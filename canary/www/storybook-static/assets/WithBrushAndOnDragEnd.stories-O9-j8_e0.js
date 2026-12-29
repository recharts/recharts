import{R as t}from"./iframe-CocPDhRV.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CTWtPMrj.js";import{B as p}from"./BarChart-DWtGp0tP.js";import{X as l}from"./XAxis-BxTLA6YZ.js";import{Y as h}from"./YAxis-D141JMDK.js";import{B as x}from"./Brush-Dko2Bn2q.js";import{B as c}from"./Bar-BJLeJQxB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1uXrS6-a.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-A9wJ7wKk.js";import"./index-CUPPTFrk.js";import"./index-_TuFAVUo.js";import"./RechartsWrapper-Dv1VfJqu.js";import"./axisSelectors-ukH921Af.js";import"./viewport-Ck7mhuvb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-L2x6_Pra.js";import"./index-CC313Eci.js";import"./renderedTicksSlice-BiLwU9cf.js";import"./index-BSJrL8lI.js";import"./fillDefinitions-dhgs_pBV.js";import"./CartesianChart-DdtEYs0f.js";import"./chartDataContext-CppsAYpw.js";import"./CategoricalChart-ebC7-OKb.js";import"./CartesianAxis-ChcaLfQk.js";import"./tags-1ets24TJ.js";import"./Layer-DidPKJ0b.js";import"./Text-DoaIf7vv.js";import"./ZIndexLayer-CeEGVNNl.js";import"./Label-CCE1kSlf.js";import"./types-CjZZ-sAz.js";import"./getTicks-CF59rqEw.js";import"./zoomAnimationRegistry-PyuO3N-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DqI9p5bV.js";import"./Rectangle-BXn1bn4B.js";import"./useAnimationId-BvzP2p5N.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DyREu9gi.js";import"./tooltipContext-D_E2gx7D.js";import"./ErrorBarContext-KpvStwZk.js";import"./activeRowSelectors-BZogau_t.js";import"./activeStyles-CnGjfdnZ.js";import"./SetGraphicalItem-Bb45b0k6.js";import"./getZIndexFromUnknown-DV5QAGHy.js";import"./useEffectiveDataKey-CMg-fH27.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
