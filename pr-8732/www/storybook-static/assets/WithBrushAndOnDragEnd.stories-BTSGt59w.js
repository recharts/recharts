import{R as t}from"./iframe-DyFetW5w.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Ddc6C3q0.js";import{B as p}from"./BarChart-Bei0ylV9.js";import{X as l}from"./XAxis-2VtJb8pP.js";import{Y as h}from"./YAxis-BU9brIbF.js";import{B as x}from"./Brush-B1gqw019.js";import{B as c}from"./Bar-BLopZoai.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./RechartsWrapper-BvSwpmqt.js";import"./axisSelectors-B0_5qVWY.js";import"./polarAxisSelectors-BHm-uozl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./Layer-CPamdrbh.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./Label-DLByBd9m.js";import"./types-D9nOFvk5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Rectangle-Xfkv4XB0.js";import"./useAnimationId-ygHi6mF3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./tooltipContext-DUZu0uWu.js";import"./ErrorBarContext-St-dJY5v.js";import"./activeStyles-7VSGqtIQ.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./getZIndexFromUnknown-Dad9UJKB.js";import"./useEffectiveDataKey-BINaR3Xe.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
