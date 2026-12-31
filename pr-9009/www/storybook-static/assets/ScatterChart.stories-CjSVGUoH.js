import{R as t}from"./iframe-TePIxSql.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-DmPO71-j.js";import{R as g}from"./zIndexSlice-mXjMd11W.js";import{X as S}from"./XAxis-BSDS5UU6.js";import{Y as h}from"./YAxis-DFLkgane.js";import{S as A}from"./Scatter-DEK1XwOo.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CHCTk-FV.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bl1Uvdyp.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./viewport-CoUNEuAt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPnoGM86.js";import"./index-ClMsjAiF.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./CartesianAxis-6xEcO28-.js";import"./tags-1ets24TJ.js";import"./Layer-BmT2zrpG.js";import"./Text-Cza809Kh.js";import"./ZIndexLayer-CLqUXpql.js";import"./Label-Cwa8APwi.js";import"./types-Bx3wykIu.js";import"./getTicks-CNisimwa.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BCnlLyFm.js";import"./tooltipContext-DWpJlWfi.js";import"./Curve-DNt5XYHW.js";import"./step-Cz87JRMM.js";import"./path-BBMZd4YL.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./activeRowSelectors-DQPNqsip.js";import"./activeStyles-BGV4sqyK.js";import"./useAnimationId-DFCTbVkA.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./useEffectiveDataKey-CFL4MbsO.js";const At={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},ft=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
