import{R as t}from"./iframe-0HjqKS0h.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-i1tmFsis.js";import{R as g}from"./zIndexSlice-BQ_O_RFp.js";import{X as S}from"./XAxis-BQ7FkAZq.js";import{Y as h}from"./YAxis-DtBtO1iP.js";import{S as A}from"./Scatter-DhUVGhdv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CzPgv8Af.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./axisSelectors-BQDi_nlt.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./polarAxisSelectors-BJakT1U2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BxfhH3Mf.js";import"./index--l-DTrnD.js";import"./index-BOTxGnpf.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./CartesianAxis-DiOXKMNG.js";import"./Layer-DlCWLBL8.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./Label-DJa2TODg.js";import"./types-BrIIi7bn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B-GBRQrf.js";import"./activeStyles-Cwl1MzXv.js";import"./useAnimationId-CF__9mLW.js";import"./Curve-Bkh1c3J3.js";import"./step-Bxn-Y1yq.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DvspMOUG.js";import"./Symbols-BLnjTlNm.js";import"./symbol-K5Zdsukl.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./ErrorBarContext-Chwmbz4I.js";import"./SetGraphicalItem-BpSORNfa.js";import"./useEffectiveDataKey-Ctim1ENV.js";import"./useZoomAwareAnimation-RqSGrh4F.js";const gt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},St=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
