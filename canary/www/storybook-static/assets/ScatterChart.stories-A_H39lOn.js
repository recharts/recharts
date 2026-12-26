import{R as t}from"./iframe-BgDnY-4U.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-pZJcvCPw.js";import{R as g}from"./zIndexSlice-CNsB_bQ2.js";import{X as S}from"./XAxis-vdbyRxt7.js";import{Y as h}from"./YAxis-CzvmV4u_.js";import{S as A}from"./Scatter-BbGRTSn_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-r32EpNI5.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CiBQHqH8.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./Layer-Cj0A-cyg.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./Label-BXw6EKy4.js";import"./types-CeR6UTdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-U993qWWt.js";import"./tooltipContext-BOgBpmkm.js";import"./Curve-BwY0ZgYu.js";import"./step-BU7VNdpq.js";import"./path-BBMZd4YL.js";import"./Symbols-BrPUXjhl.js";import"./symbol-CIUdBiAE.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./ErrorBarContext-D0ka25g1.js";import"./activeRowSelectors-C6V5UMU8.js";import"./activeStyles-J62vMZ_Z.js";import"./useAnimationId-DB0L03wD.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./useEffectiveDataKey-BQeHO61N.js";import"./zoomAnimationRegistry-BnHfTbqA.js";const ht={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},At=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(e=r.parameters)==null?void 0:e.docs)==null?void 0:m.source}}};export{r as API,At as __namedExportsOrder,ht as default};
