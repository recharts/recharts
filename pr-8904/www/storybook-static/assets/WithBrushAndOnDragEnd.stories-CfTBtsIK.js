import{R as t}from"./iframe-DF1Q3x1o.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-oiyVUOqB.js";import{B as p}from"./BarChart-DyN7_Sh4.js";import{X as l}from"./XAxis-CvupyN7D.js";import{Y as h}from"./YAxis-DzvfisEN.js";import{B as x}from"./Brush-BcKzOnP_.js";import{B as c}from"./Bar-jo2WBKEg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./RechartsWrapper-CjlYmymF.js";import"./axisSelectors-BU7H0wBM.js";import"./viewport-BgcJCGYP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./Layer-C4Z2nVZV.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./Label-DxcElzn6.js";import"./types-6GWKGlZC.js";import"./getTicks-Ckga1Uux.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DQXv0YSL.js";import"./Rectangle-CA2V-kDN.js";import"./useAnimationId-Bjj330Zu.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./tooltipContext-zRi8Lt45.js";import"./ErrorBarContext-BDYUl74x.js";import"./activeRowSelectors-CjH15NrC.js";import"./activeStyles-DLqIXYEE.js";import"./SetGraphicalItem-_xBhUG73.js";import"./getZIndexFromUnknown-DJnp6IgU.js";import"./useEffectiveDataKey-CCbA0fo_.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
