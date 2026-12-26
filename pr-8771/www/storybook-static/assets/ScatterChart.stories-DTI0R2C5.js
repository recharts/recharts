import{R as t}from"./iframe-Cg34QP0E.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-bjloFpTl.js";import{R as g}from"./zIndexSlice-o_ydolPm.js";import{X as S}from"./XAxis-Ccgo6FIq.js";import{Y as h}from"./YAxis-ctAmHZJg.js";import{S as A}from"./Scatter-2lwOzQw0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CdiiE0Qv.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./axisSelectors-iVwHn1Tt.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./viewport-4b1-bpRd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./CartesianChart-DGB9Bl_U.js";import"./chartDataContext-T4DOmSS7.js";import"./CategoricalChart-B9nYDAcY.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./Layer-n8unDU9o.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./Label-DO2iwCkN.js";import"./types-B4d3IwpX.js";import"./getTicks-Bb1yiLGX.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CVwau0Ry.js";import"./tooltipContext-CVBAX5XC.js";import"./Curve-C4xd7hAv.js";import"./step-B5gJUX_Y.js";import"./path-BBMZd4YL.js";import"./Symbols-qHc9WL4Z.js";import"./symbol-DnG24CMg.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./ErrorBarContext-CKO9845O.js";import"./activeRowSelectors-yOv6JNj5.js";import"./activeStyles-U039olu_.js";import"./useAnimationId-8qle7Olb.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./useEffectiveDataKey-DIoVoKNQ.js";const At={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},ft=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
