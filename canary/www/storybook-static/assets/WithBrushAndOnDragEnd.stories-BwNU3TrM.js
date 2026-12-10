import{R as t}from"./iframe-BQuQf-_C.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ChFLwOWW.js";import{B as p}from"./BarChart-B3wB9xtl.js";import{X as l}from"./XAxis-TXrzrFHX.js";import{Y as h}from"./YAxis-sbX1BeZL.js";import{B as x}from"./Brush-8kr2WlhV.js";import{B as c}from"./Bar-DEjc3Tkt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CD9cqm4f.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D-dIouTB.js";import"./index-BBuamjEv.js";import"./index-B3AqEf65.js";import"./RechartsWrapper-CkWuNeSQ.js";import"./axisSelectors-dt6vU28N.js";import"./polarAxisSelectors-BTzcG8Zo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BxBqtnHC.js";import"./index-kLMD1fWd.js";import"./renderedTicksSlice-CMJWSazh.js";import"./index-DuFR1qMU.js";import"./fillDefinitions-_VNbgx2b.js";import"./CartesianChart-D9nUfS4V.js";import"./chartDataContext-BOojKRQS.js";import"./CategoricalChart-olnCsR4b.js";import"./CartesianAxis-BN7JVP-7.js";import"./tags-1ets24TJ.js";import"./Layer-CQPvILty.js";import"./Text-JqyC4B9c.js";import"./ZIndexLayer-CeMqIXzM.js";import"./Label-JYcbHtfC.js";import"./types-RBiYJc71.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DH6C5Zp8.js";import"./Rectangle-DU9rpoKk.js";import"./useAnimationId-DfcOQyMU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CgvgwgL3.js";import"./tooltipContext-CENQNkdN.js";import"./ErrorBarContext-BjZgATn7.js";import"./activeStyles-DQop2Xsr.js";import"./SetGraphicalItem-UdljUljB.js";import"./getZIndexFromUnknown-Chd9cf-k.js";import"./useEffectiveDataKey-CdG7Pfmp.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
