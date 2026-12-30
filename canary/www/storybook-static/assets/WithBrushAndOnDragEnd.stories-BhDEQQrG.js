import{R as t}from"./iframe-BS2xPZAd.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-1iJAenVc.js";import{B as p}from"./BarChart-y9Jx892S.js";import{X as l}from"./XAxis-DgfbMA2w.js";import{Y as h}from"./YAxis-D0gf0i6c.js";import{B as x}from"./Brush-7vnV0v6w.js";import{B as c}from"./Bar-CDhkBiAs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdOMSJ0m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C2Vurz1g.js";import"./index-CQO33So0.js";import"./index-tHDsWRb5.js";import"./RechartsWrapper-B-1nyQOu.js";import"./axisSelectors-DVh4OuFv.js";import"./viewport-DsXZFJ4C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C0f96lGl.js";import"./index-DK_Q4Hw2.js";import"./renderedTicksSlice-U3ny0jsf.js";import"./index-DkdpiFMR.js";import"./fillDefinitions-C9sHCual.js";import"./CartesianChart-D1B5SC_g.js";import"./chartDataContext-Cu93LmI0.js";import"./CategoricalChart-DFSxJ1Dd.js";import"./CartesianAxis-jPu4gPbD.js";import"./tags-1ets24TJ.js";import"./Layer-cwwM15BN.js";import"./Text-D60c4nHR.js";import"./ZIndexLayer-Bc9hRtBv.js";import"./Label-UrFlOWr3.js";import"./types-1vaV77eC.js";import"./getTicks-B-oyfCei.js";import"./zoomAnimationRegistry-Bv-f4fJr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DEC-l41q.js";import"./Rectangle-DkOiXVk3.js";import"./useAnimationId-C4DTpbeN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-rkUyg4_w.js";import"./tooltipContext-CXWIKT2S.js";import"./ErrorBarContext-DEY-esoP.js";import"./activeRowSelectors-Dsx0O6kY.js";import"./activeStyles-GDi7fFNA.js";import"./SetGraphicalItem-E6PJoDI6.js";import"./getZIndexFromUnknown-Du1bXBGV.js";import"./useEffectiveDataKey-C8TCUWBJ.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
