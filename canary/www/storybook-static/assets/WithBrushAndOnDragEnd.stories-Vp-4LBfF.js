import{R as t}from"./iframe-DTfEeFto.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Cg58obLu.js";import{B as p}from"./BarChart-EREGfZnB.js";import{X as l}from"./XAxis-Cgg5d0C5.js";import{Y as h}from"./YAxis-C2Nmyrdm.js";import{B as x}from"./Brush-CC70wmkV.js";import{B as c}from"./Bar-C2xVDadM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQy8XUn1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CT0s6WDP.js";import"./index-CUNUsLQT.js";import"./index-gcdgHaA2.js";import"./RechartsWrapper-DYxjjx4V.js";import"./axisSelectors-9xBTEbUf.js";import"./viewport-O-ppI94m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BgS77ON4.js";import"./index-Be0hkgwO.js";import"./renderedTicksSlice-DWNqa6FP.js";import"./index-BGMOGEBk.js";import"./fillDefinitions-DMeigv86.js";import"./CartesianChart-CRda_dbL.js";import"./chartDataContext-CNX-5YIi.js";import"./CategoricalChart-nQRLx7mo.js";import"./CartesianAxis-BhxLPPuz.js";import"./tags-1ets24TJ.js";import"./Layer-Bqy9erto.js";import"./Text-BbWp-Dz1.js";import"./ZIndexLayer-DxZJWm-z.js";import"./Label-BE9uO_KR.js";import"./types-BlJhfur3.js";import"./getTicks-TNNrF0sa.js";import"./zoomAnimationRegistry-CbmQW6bh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DGL1kSzA.js";import"./Rectangle-VVbcYAZO.js";import"./useAnimationId-fW3QnV2t.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-lWO2HS4V.js";import"./tooltipContext-DuYbhi6Y.js";import"./ErrorBarContext-D-YfKugZ.js";import"./activeRowSelectors-CiHxbQBs.js";import"./activeStyles-BpODipD5.js";import"./SetGraphicalItem-Nd5hWh7W.js";import"./getZIndexFromUnknown-DIJ644G1.js";import"./useEffectiveDataKey-CPvKL9u8.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
