import{R as t}from"./iframe-CkghGc69.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CbuU-qtN.js";import{B as p}from"./BarChart-BU5wMz7Q.js";import{X as l}from"./XAxis-DVA0XqZA.js";import{Y as h}from"./YAxis-BkQwoS-x.js";import{B as x}from"./Brush-C4Mis6bT.js";import{B as c}from"./Bar-B75dv0sr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./RechartsWrapper-B9meaEX6.js";import"./axisSelectors-DWeWAfIG.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-xkk5Lrdr.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./CartesianAxis-DByG4XpA.js";import"./Layer-DMCYltUk.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./Label-o4i-pj7T.js";import"./types-xBZN9QZD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BLluqAzB.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Ppl-hx6K.js";import"./useAnimationId-Bt908mbB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPeph3oA.js";import"./tooltipContext-Bi7BuOye.js";import"./ErrorBarContext-DIKRDG8X.js";import"./activeStyles-HdsBGSDH.js";import"./SetGraphicalItem-BJoVdSIx.js";import"./getZIndexFromUnknown-B2SNCDrq.js";import"./useEffectiveDataKey-D-5e-IPA.js";import"./useZoomAwareAnimation-DhioDyT1.js";import"./omit-BiaS71oZ.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
