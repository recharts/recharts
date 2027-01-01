import{R as t}from"./iframe-CAXHLAnR.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-CkvRQQxs.js";import{R as g}from"./zIndexSlice-MJi458UF.js";import{X as S}from"./XAxis-DzR4dUHn.js";import{Y as h}from"./YAxis-BOgN42CP.js";import{S as A}from"./Scatter-BHoFYTcN.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C9WTjUsq.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DCSXtLVW.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./viewport-Brz1_Wtm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./Layer-C2pGoH1E.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./Label-OIR7H3cA.js";import"./types-IXvhTxbk.js";import"./getTicks-Di59i6-O.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BFNkFS5z.js";import"./tooltipContext-DEbd6kBA.js";import"./Curve-B1Ncs7nQ.js";import"./step-CzS52J2q.js";import"./path-BBMZd4YL.js";import"./Symbols-CUsC7u_O.js";import"./symbol-BbGE7LWY.js";import"./ActiveShapeUtils-BvV1ywGn.js";import"./ErrorBarContext-DKoOGZ91.js";import"./activeRowSelectors-D6swYAxy.js";import"./activeStyles-C_XZtyyM.js";import"./useAnimationId-CTKUVdI3.js";import"./SetGraphicalItem-D9UKuU_A.js";import"./useEffectiveDataKey-DYBicL4V.js";const At={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},ft=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(e=r.parameters)==null?void 0:e.docs)==null?void 0:m.source}}};export{r as API,ft as __namedExportsOrder,At as default};
