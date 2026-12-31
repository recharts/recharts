import{R as t}from"./iframe-fxXOGGFJ.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ANnOZCR4.js";import{B as p}from"./BarChart-D4WRk3h3.js";import{X as l}from"./XAxis-CjGJWQ8W.js";import{Y as h}from"./YAxis-7xxPCl5s.js";import{B as x}from"./Brush-BHSIKjLR.js";import{B as c}from"./Bar-DIJ7HQz4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D65PdDQf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-NNfPfEDG.js";import"./index-BBAptbjI.js";import"./index-eqkRxEhB.js";import"./RechartsWrapper-BvzjDTss.js";import"./axisSelectors-CUYPvWCK.js";import"./viewport-BGTmJTTH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C2WKMQmN.js";import"./index-VjyPOBY2.js";import"./renderedTicksSlice-CRe6YrOc.js";import"./index-C83H5wcw.js";import"./fillDefinitions-BgSeNuLm.js";import"./CartesianChart-82Ipb7N8.js";import"./chartDataContext-Bmp9FsS7.js";import"./CategoricalChart-CwOofm3n.js";import"./CartesianAxis-9Lw_USqR.js";import"./tags-1ets24TJ.js";import"./Layer-CMlCeTA1.js";import"./Text-DqUdGcjc.js";import"./ZIndexLayer-D5r5QeH4.js";import"./Label-DYUQmiOV.js";import"./types-qibUZlb0.js";import"./getTicks-CTPIAhJe.js";import"./zoomAnimationRegistry-C36DQqXA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BlFv6p-n.js";import"./Rectangle-Bb-63nVm.js";import"./useAnimationId-DewFjA9Z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C57bNLqn.js";import"./tooltipContext-DYXvGU3d.js";import"./ErrorBarContext-CaTBC_Bc.js";import"./activeRowSelectors-Mgc1eXoC.js";import"./activeStyles-CljZQPjT.js";import"./SetGraphicalItem-Cr1ubbld.js";import"./getZIndexFromUnknown-BHoNOqxS.js";import"./useEffectiveDataKey-DsNnBcB5.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
