import{R as t}from"./iframe-DiYKDWsa.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CPNsF5uL.js";import{B as p}from"./BarChart-BZ2NL9n2.js";import{X as l}from"./XAxis-Bzu6Ttp6.js";import{Y as h}from"./YAxis-CWWnMgL9.js";import{B as x}from"./Brush-B5wIp5O8.js";import{B as c}from"./Bar-peacvC8J.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-bxjqET.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B6_b5OLD.js";import"./index-DXLijPjX.js";import"./index-CrLpR6VL.js";import"./RechartsWrapper-Hxcm92As.js";import"./axisSelectors-CGH60tX3.js";import"./polarAxisSelectors-rJXIdn4O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Z74IntVz.js";import"./index-BiYQhqPj.js";import"./renderedTicksSlice-zyC3cLOb.js";import"./index-gSgK5ZEw.js";import"./fillDefinitions-B24oltNW.js";import"./CartesianChart-BXZCnTYp.js";import"./chartDataContext-CNhBvr5P.js";import"./CategoricalChart-HUaxEgfV.js";import"./CartesianAxis-D1oHYV-o.js";import"./tags-1ets24TJ.js";import"./Layer-BUoLrl7M.js";import"./Text-B5bZl3xM.js";import"./ZIndexLayer-D3gK84VN.js";import"./Label-Ba7k4_NQ.js";import"./types-BiZ7AU0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Dfar-6Qn.js";import"./Rectangle-DWgeBfac.js";import"./useAnimationId-CwT-r0dI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJYmbgSV.js";import"./tooltipContext-CGP1S-mj.js";import"./ErrorBarContext-C33fL2Gb.js";import"./activeStyles-CI1XEyuv.js";import"./SetGraphicalItem-7wuEt-4n.js";import"./getZIndexFromUnknown-CFKQanDb.js";import"./useEffectiveDataKey-BRgcldWM.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
