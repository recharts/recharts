import{R as t}from"./iframe-DuAyNm1K.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CP3MoM8z.js";import{B as p}from"./BarChart-DTlukFcC.js";import{X as l}from"./XAxis-kMitdb1l.js";import{Y as h}from"./YAxis-GPUYRCsh.js";import{B as x}from"./Brush-CXyzqp7n.js";import{B as c}from"./Bar-DRZALs-L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bue2f2x6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CbSrJKB6.js";import"./index-Bfzqe5_n.js";import"./index-CjyYuz9O.js";import"./RechartsWrapper-Zuxoc6d3.js";import"./axisSelectors-DHwWGFIi.js";import"./polarAxisSelectors-JJSreeeT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BbstxesM.js";import"./index-DD3dXyjw.js";import"./renderedTicksSlice-DmniwXw5.js";import"./index-DRUKo1Q8.js";import"./fillDefinitions-C26FTl7v.js";import"./CartesianChart-DDrZ6voJ.js";import"./chartDataContext-DlQfdss8.js";import"./CategoricalChart-ZWKITlFJ.js";import"./CartesianAxis-B6BKAtZn.js";import"./tags-1ets24TJ.js";import"./Layer-BUidkAQR.js";import"./Text-B81yGJgP.js";import"./ZIndexLayer-opH3zh86.js";import"./Label-BG0sEBzK.js";import"./types-iLWepYkm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DRuUEw6j.js";import"./Rectangle-BPrqH6L6.js";import"./useAnimationId-Bf4GC6Sw.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D8CR-iv2.js";import"./tooltipContext-Bzm5-39q.js";import"./ErrorBarContext-Ca_vrW_J.js";import"./activeStyles-oWhuhsAj.js";import"./SetGraphicalItem-DFvWloCj.js";import"./getZIndexFromUnknown-UJWaDKB0.js";import"./useEffectiveDataKey-Bl2BtARS.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
