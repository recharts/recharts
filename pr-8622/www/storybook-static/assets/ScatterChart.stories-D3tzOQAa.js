import{R as t}from"./iframe-DX1C031P.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-BzvnEuRp.js";import{R as g}from"./zIndexSlice-ClgxFEjK.js";import{X as S}from"./XAxis-CkU9QqiF.js";import{Y as h}from"./YAxis-BwW2KKfZ.js";import{S as A}from"./Scatter-DcEPrYlj.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BUMEj2zl.js";import"./resolveDefaultProps-Do2sCwWs.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CEI7oiQA.js";import"./redux-toolkit.esm-C6eERoWM.js";import"./index-CEKXG0_t.js";import"./index-eMfV3nUA.js";import"./polarAxisSelectors-DlE1RMO-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3l5KI9z8.js";import"./index-74kwM8Uf.js";import"./renderedTicksSlice-DmjfKYNA.js";import"./index-D2aMILWy.js";import"./fillDefinitions-BJIVAvqa.js";import"./CartesianChart-DLJKxMgv.js";import"./chartDataContext-DeBPoQjo.js";import"./CategoricalChart-DKvmrdoN.js";import"./CartesianAxis-jgzAUQDk.js";import"./tags-1ets24TJ.js";import"./Layer-DyYN9Jbv.js";import"./Text-Dhkt1ePX.js";import"./ZIndexLayer-Gqzmj7X0.js";import"./Label-D5jcQE2Y.js";import"./types-CoAU7pAj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BDo1UwOH.js";import"./activeStyles-Cmjd_HAr.js";import"./useAnimationId-QzzsaYWI.js";import"./Curve-CPyclN1-.js";import"./step-BKIP4o3w.js";import"./path-BBMZd4YL.js";import"./tooltipContext-B6cHfXZB.js";import"./Symbols-CVz-ojDl.js";import"./symbol-BB_di9zJ.js";import"./ActiveShapeUtils-D-IGAWqu.js";import"./ErrorBarContext-BWOaqxHI.js";import"./SetGraphicalItem-vc6bJ_l3.js";import"./useEffectiveDataKey-D4Uk7g0U.js";const dt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},gt=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(a=(e=r.parameters)==null?void 0:e.docs)==null?void 0:a.source}}};export{r as API,gt as __namedExportsOrder,dt as default};
