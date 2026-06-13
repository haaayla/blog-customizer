import {
	useState,
	useRef,
	useEffect,
	Dispatch,
	SetStateAction,
	FormEvent,
} from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import styles from './ArticleParamsForm.module.scss';

import {
	defaultArticleState,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	ArticleStateType,
} from 'src/constants/articleProps';

type ArticleParamsFormProps = {
	setArticleState: Dispatch<SetStateAction<ArticleStateType>>;
};

export const ArticleParamsForm = ({
	setArticleState,
}: ArticleParamsFormProps) => {
	const [isOpen, setIsOpen] = useState(false);

	const [formState, setFormState] = useState(defaultArticleState);

	const asideRef = useRef<HTMLElement>(null);

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleClickOutside = (event: MouseEvent) => {
			if (
				asideRef.current &&
				!asideRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isOpen]);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		setArticleState(formState);
	};

	const handleReset = () => {
		setFormState(defaultArticleState);
		setArticleState(defaultArticleState);
	};

	return (
		<>
			<ArrowButton
				isOpen={isOpen}
				onClick={() => setIsOpen((prev) => !prev)}
			/>

			<aside
				ref={asideRef}
				className={clsx(
					styles.container,
					isOpen && styles.container_open
				)}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<div className={styles.title}>
						<Text as='h2' size={31} weight={800} uppercase>
							Задайте параметры
						</Text>
					</div>

					<div className={styles.section}>
						<Select
							title='ШРИФТ'
							options={fontFamilyOptions}
							selected={formState.fontFamilyOption}
							onChange={(option) =>
								setFormState({
									...formState,
									fontFamilyOption: option,
								})
							}
						/>
					</div>

					<div className={styles.section}>
						<RadioGroup
							title='РАЗМЕР ШРИФТА'
							name='font-size'
							options={fontSizeOptions}
							selected={formState.fontSizeOption}
							onChange={(option) =>
								setFormState({
									...formState,
									fontSizeOption: option,
								})
							}
						/>
					</div>

					<div className={styles.section}>
						<Select
							title='ЦВЕТ ШРИФТА'
							options={fontColors}
							selected={formState.fontColor}
							onChange={(option) =>
								setFormState({
									...formState,
									fontColor: option,
								})
							}
						/>
					</div>

					<div className={styles.separatorSection}>
						<Separator />
					</div>

					<div className={styles.section}>
						<Select
							title='ЦВЕТ ФОНА'
							options={backgroundColors}
							selected={formState.backgroundColor}
							onChange={(option) =>
								setFormState({
									...formState,
									backgroundColor: option,
								})
							}
						/>
					</div>

					<div className={styles.widthSection}>
						<Select
							title='ШИРИНА КОНТЕНТА'
							options={contentWidthArr}
							selected={formState.contentWidth}
							onChange={(option) =>
								setFormState({
									...formState,
									contentWidth: option,
								})
							}
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};