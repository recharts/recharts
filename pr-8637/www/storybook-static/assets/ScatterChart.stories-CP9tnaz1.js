import{R as t}from"./iframe-DKfWmdvi.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-z3G_4MUp.js";import{R as g}from"./zIndexSlice-CUnOPIRJ.js";import{X as S}from"./XAxis-BvkJAfc3.js";import{Y as h}from"./YAxis-CjiGBGGD.js";import{S as A}from"./Scatter-DxWeMDjF.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-oqs0oavw.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C4CzJMJd.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CE7KIYsb.js";import"./index-C63ad0el.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./Layer-C6bs_452.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./Label-D1XJ3xSM.js";import"./types-Cgzs9cHB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CR5HIZll.js";import"./tooltipContext-Bi0JhBtn.js";import"./Curve-DqzSm646.js";import"./step-CQp5LIta.js";import"./path-BBMZd4YL.js";import"./Symbols-C1S2L5Mr.js";import"./symbol-tV7NdfiL.js";import"./ActiveShapeUtils-BU1RAlvM.js";import"./ErrorBarContext-1Qh_3AfZ.js";import"./activeStyles-DW24g7M-.js";import"./useAnimationId-B6Q34_4G.js";import"./SetGraphicalItem-BQ-reODA.js";import"./useEffectiveDataKey-CCQv9qAq.js";const dt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},gt=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
