import{R as t}from"./iframe-DeebgLal.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-COx_6zQ2.js";import{B as p}from"./BarChart-fkz-6KUg.js";import{X as l}from"./XAxis-CXwC9fK5.js";import{Y as h}from"./YAxis-xEAGR5MB.js";import{B as x}from"./Brush-BVXJqQY8.js";import{B as c}from"./Bar-tTfoaF0G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BF_Ik0EN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-yVAqzkvl.js";import"./index-C-4pVl2r.js";import"./index-CMgEyQvv.js";import"./RechartsWrapper-Zs5ASBRm.js";import"./axisSelectors-BgHuXk5E.js";import"./polarAxisSelectors-dSOWPi2z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BzqwJfmv.js";import"./index-CEQe_rUR.js";import"./renderedTicksSlice-BLMkyz5A.js";import"./index-BEfqcz7H.js";import"./fillDefinitions-CchhGDS9.js";import"./CartesianChart-CSp4WA40.js";import"./chartDataContext-k836aLI8.js";import"./CategoricalChart-BOYsLQ6Y.js";import"./CartesianAxis-DNY8_xEI.js";import"./tags-1ets24TJ.js";import"./Layer-C1H2TXeb.js";import"./Text-B5JiLPeR.js";import"./ZIndexLayer-Csp3jnXC.js";import"./Label-DP6mEX__.js";import"./types-Cw4oBOhT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CwnZy3uF.js";import"./Rectangle-xv9VpkCc.js";import"./useAnimationId-ae5r3jJ8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D9AoOZWQ.js";import"./tooltipContext-BgaliEka.js";import"./ErrorBarContext-DMX713TJ.js";import"./activeStyles-CqFYDsPv.js";import"./SetGraphicalItem-x0m_S020.js";import"./getZIndexFromUnknown-C5FdlfQf.js";import"./useEffectiveDataKey-CtjZAtMe.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
