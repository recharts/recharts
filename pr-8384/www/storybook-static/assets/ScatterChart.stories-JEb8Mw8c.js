import{R as t}from"./iframe-CaRL06_q.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-WkICs9hN.js";import{R as g}from"./zIndexSlice-B3-EXDSn.js";import{X as S}from"./XAxis-BZYW8fNw.js";import{Y as h}from"./YAxis-B1YRibEO.js";import{S as A}from"./Scatter-CFUlPM1i.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B5H8LQiG.js";import"./resolveDefaultProps-BUuP1dQg.js";import"./get-cmkoey9f.js";import"./axisSelectors-DupxNv6A.js";import"./redux-toolkit.esm-CZtCFflw.js";import"./index-CUFtJBvv.js";import"./index-Cc-J8AIn.js";import"./polarAxisSelectors-Dd4CfOxC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bab0EpP9.js";import"./index-BKhD2lkw.js";import"./index-C1vFXapm.js";import"./renderedTicksSlice-s_xYCdAI.js";import"./index-D7zmHCNL.js";import"./fillDefinitions-Dxrl2rgS.js";import"./CartesianChart-BikTPWpC.js";import"./chartDataContext-C4XNpRE_.js";import"./CategoricalChart-BimSVwvC.js";import"./CartesianAxis-XEI1dtIp.js";import"./Layer-Da0BtykQ.js";import"./Text-nLI6TPLL.js";import"./ZIndexLayer-Bytx5pPT.js";import"./Label-Duy8SWvw.js";import"./types-Bla6_F2g.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BgKJkCCn.js";import"./activeStyles-DPgNHHFj.js";import"./useAnimationId-vGkXRffO.js";import"./Curve-CWaMq-Km.js";import"./step-BmFHMx3z.js";import"./path-BBMZd4YL.js";import"./tooltipContext-xkq4JkyH.js";import"./Symbols-6yz78P14.js";import"./symbol-D_xubDJC.js";import"./ActiveShapeUtils-CComG5R9.js";import"./ErrorBarContext-DNh9P5yT.js";import"./SetGraphicalItem-C1Nsg2Ts.js";import"./useEffectiveDataKey-Bzczi6sA.js";import"./useZoomAwareAnimation-CzCBLYqu.js";const gt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},St=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
