import{R as t}from"./iframe-ClyQm9Hu.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-Bt5J9pj8.js";import{R as g}from"./zIndexSlice-DfMt2igK.js";import{X as S}from"./XAxis-CcNUqOS1.js";import{Y as h}from"./YAxis-PLDxn9zD.js";import{S as A}from"./Scatter-LNOXc1G5.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CVhhxEIN.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C0NxymxZ.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./viewport-Cp0ZMX8L.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./CartesianChart-C3GQvk7t.js";import"./chartDataContext-y8d7QWeX.js";import"./CategoricalChart-CC4LMy0J.js";import"./CartesianAxis-C85-U-RL.js";import"./tags-1ets24TJ.js";import"./Layer-D7GVbr9D.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./Label-D7MPh_ik.js";import"./types-ByTpv0Jb.js";import"./getTicks-BJ3-elpJ.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DUUF-nm_.js";import"./tooltipContext-D_H1r4ZI.js";import"./Curve-ByziDCal.js";import"./step-ZotAKcbz.js";import"./path-BBMZd4YL.js";import"./Symbols-CvgHV1LI.js";import"./symbol-DLI50iZF.js";import"./ActiveShapeUtils-CN0HfzSN.js";import"./ErrorBarContext-AJCq8Esr.js";import"./activeRowSelectors-DGGLiIBm.js";import"./activeStyles-9-E35Z25.js";import"./useAnimationId-DaUvde8G.js";import"./SetGraphicalItem-hqFUDFlp.js";import"./useEffectiveDataKey-Dz00ls3k.js";const At={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},ft=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
