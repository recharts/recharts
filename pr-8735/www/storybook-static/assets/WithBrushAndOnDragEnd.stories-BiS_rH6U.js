import{R as t}from"./iframe-CZw24FHI.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-XrH-dXno.js";import{B as p}from"./BarChart-C_oi6QYs.js";import{X as l}from"./XAxis-6qoDNZOt.js";import{Y as h}from"./YAxis-Bdm2MZFd.js";import{B as x}from"./Brush-BiVs9Z4i.js";import{B as c}from"./Bar-D0tln2ks.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBaByzMn.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BfB1iGZR.js";import"./index-Ue7oBKAk.js";import"./index-B-NX6mDl.js";import"./RechartsWrapper-BrsU9Twb.js";import"./axisSelectors-CvXWEn0M.js";import"./polarAxisSelectors-Cj_VvEw-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BmjiEoSP.js";import"./index-C7YNfX2A.js";import"./renderedTicksSlice-BH6NXx1k.js";import"./index-BsfRgsS_.js";import"./fillDefinitions-BOli4YNQ.js";import"./CartesianChart-DQdrpOiH.js";import"./chartDataContext-BntEDVTD.js";import"./CategoricalChart-r7zqt1rl.js";import"./CartesianAxis-itjzTfDX.js";import"./tags-1ets24TJ.js";import"./Layer-YJyryjEz.js";import"./Text-C7yl8wxw.js";import"./ZIndexLayer-DdXFDX3M.js";import"./Label-DkgoR_VZ.js";import"./types-QLboTdYP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cm9mnguI.js";import"./Rectangle-BHFsA3g9.js";import"./useAnimationId-Dne7x5-N.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPSFQnvL.js";import"./tooltipContext-Cy5rjBiO.js";import"./ErrorBarContext-CPUMO87I.js";import"./activeStyles-VtPW1Sgf.js";import"./SetGraphicalItem-Ca5nEhTB.js";import"./getZIndexFromUnknown-D4g52T6v.js";import"./useEffectiveDataKey-C2bRTWZY.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
