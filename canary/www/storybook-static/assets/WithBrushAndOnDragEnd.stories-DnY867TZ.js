import{R as t}from"./iframe-Csn-K9_6.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DJvDNEjw.js";import{B as p}from"./BarChart-5hsQWLek.js";import{X as l}from"./XAxis-BQkIhLz_.js";import{Y as h}from"./YAxis-DWpHWlXJ.js";import{B as x}from"./Brush-CyBFRgR1.js";import{B as c}from"./Bar-CPSN_rjp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./RechartsWrapper-zIvkgIn-.js";import"./axisSelectors-CtVsR7p-.js";import"./viewport-Y7aZOmMz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./CartesianAxis-D-KUAxd3.js";import"./tags-1ets24TJ.js";import"./Layer-j6zdgyMk.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./Label-D7Zeoa44.js";import"./types-6T21v-O7.js";import"./getTicks-CtQvUR8m.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C6G9NFG6.js";import"./Rectangle-BJlwLFn9.js";import"./useAnimationId-DDslpo8V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./tooltipContext-kgMNyL1u.js";import"./ErrorBarContext-Cko8x3Tw.js";import"./activeRowSelectors-pMvfJJrW.js";import"./activeStyles-BYyenTz7.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./getZIndexFromUnknown-PtyOhGZZ.js";import"./useEffectiveDataKey-U-2-XE7f.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
