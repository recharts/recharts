import{R as t}from"./iframe-B9x98kyL.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C9Sg6RIZ.js";import{B as p}from"./BarChart-CiI7rSxF.js";import{X as l}from"./XAxis-5jH3OitH.js";import{Y as h}from"./YAxis-Bu6uRj69.js";import{B as x}from"./Brush-B5DFJ9BK.js";import{B as c}from"./Bar-CBvx2S-I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BtYbnG7z.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DvZd1xfT.js";import"./index-DWxNT4rm.js";import"./index-DQJJZw9v.js";import"./RechartsWrapper-DWtqnRJ2.js";import"./axisSelectors-2ZDkEPaY.js";import"./polarAxisSelectors-CnZYiLEJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CGmLsEBA.js";import"./index-BuKkro4N.js";import"./renderedTicksSlice-gzfTiBsi.js";import"./index-D83kaZO4.js";import"./fillDefinitions-B5uzyCsA.js";import"./CartesianChart-BEzGjUgi.js";import"./chartDataContext-qlW3vvXs.js";import"./CategoricalChart-TGSsvZ0G.js";import"./CartesianAxis-zbfi4IIV.js";import"./tags-1ets24TJ.js";import"./Layer-BziRfAE6.js";import"./Text-ChZFacHW.js";import"./ZIndexLayer-B3kcx2fw.js";import"./Label-C0E0SyCP.js";import"./types-CGWWmsr6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DLjv2mDm.js";import"./Rectangle-D3ShJNR4.js";import"./useAnimationId-zUFXxFqW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BTBlecMw.js";import"./tooltipContext-DUYAUw5B.js";import"./ErrorBarContext-CquevCrp.js";import"./activeStyles-I2iwW0q9.js";import"./SetGraphicalItem-BZ8p_Cpj.js";import"./getZIndexFromUnknown-DQHF2XvL.js";import"./useEffectiveDataKey-0mySRWHN.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
