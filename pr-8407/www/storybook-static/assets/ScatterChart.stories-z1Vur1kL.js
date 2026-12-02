import{R as t}from"./iframe-r--bDPJ2.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-C1_ltk1G.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-krc-gBZk.js";import{R as g}from"./zIndexSlice-B3ObGt2H.js";import{X as S}from"./XAxis-BfJIFYQR.js";import{Y as h}from"./YAxis-CpB0Hw3T.js";import{S as A}from"./Scatter-BV0B5Fqq.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./axisSelectors-YQqJNKaN.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Piu_jCyK.js";import"./index-BWu0RBmb.js";import"./index-Bu5Lw8A9.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./chartDataContext-b821UKde.js";import"./CategoricalChart-DhuCZcJ7.js";import"./CartesianAxis-Whd8aKHC.js";import"./Layer-DfuWr1iD.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./Label-Ar-4jN84.js";import"./types-IWjbOrOV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-3ko2a2x7.js";import"./activeStyles-sXci804n.js";import"./useAnimationId-DjxDXZV3.js";import"./Curve-D4Rf30fJ.js";import"./step-DtpMbXeB.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DrsAGvF7.js";import"./Symbols-DCUMNzSW.js";import"./symbol-BCNj-S4D.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./ErrorBarContext-C7aYmSOV.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./useEffectiveDataKey-BuGj1WyN.js";import"./useZoomAwareAnimation-DZl4BTPF.js";const gt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},St=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const {
      data,
      ...rest
    } = args;
    return <ResponsiveContainer width="100%" height={400}>
        <ScatterChart {...rest}>
          <XAxis dataKey="x" />
          <YAxis dataKey="y" />
          <Scatter data={data} />
        </ScatterChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(ScatterChartArgs),
    data: coordinateData,
    margin: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  }
}`,...(a=(e=r.parameters)==null?void 0:e.docs)==null?void 0:a.source}}};export{r as API,St as __namedExportsOrder,gt as default};
