import{R as t}from"./iframe-BLshPbUe.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-dV2dmaQT.js";import{R as g}from"./zIndexSlice-DBHjarMw.js";import{X as S}from"./XAxis-UEiETIgz.js";import{Y as h}from"./YAxis-D_wW-N1d.js";import{S as A}from"./Scatter-C45K85Lx.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-VGui9LlZ.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bw8Rxqew.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./CartesianAxis-7FgrTZOG.js";import"./tags-1ets24TJ.js";import"./Layer-DEH8wEnT.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./Label-BX_3bX4M.js";import"./types-BdDtt8Do.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DdGT_MXF.js";import"./tooltipContext-DDL9HOXS.js";import"./Curve-C75BX6TU.js";import"./step-DMsjK38h.js";import"./path-BBMZd4YL.js";import"./Symbols-BMCAUsH5.js";import"./symbol-BUQhU5n2.js";import"./ActiveShapeUtils-DJPa055z.js";import"./ErrorBarContext-YDAidhSF.js";import"./activeRowSelectors-CAkRZgN2.js";import"./activeStyles-R96R_Efz.js";import"./useAnimationId-rLmIECDz.js";import"./SetGraphicalItem-DvWpzov6.js";import"./useEffectiveDataKey-J8un6go4.js";import"./zoomAnimationRegistry-BIesrxGp.js";const ht={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},At=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
