import{R as t}from"./iframe-beYmAKVB.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DWZJGoYD.js";import{B as p}from"./BarChart-k4edX-rq.js";import{X as l}from"./XAxis-LNAGASCQ.js";import{Y as h}from"./YAxis-BQnnr9VP.js";import{B as x}from"./Brush-BFbyJERq.js";import{B as c}from"./Bar-DD5asabc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ckr_OiI_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dg3H_zvd.js";import"./index-DQRa0Pm9.js";import"./index-9gm3ekDv.js";import"./RechartsWrapper-BeGUQGqw.js";import"./axisSelectors-BqA0wG_j.js";import"./polarAxisSelectors-Dh5V9DUQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BX8BS_Ks.js";import"./index-52P0W9nk.js";import"./renderedTicksSlice-C5ZCQr63.js";import"./index-o0g-BDEH.js";import"./fillDefinitions-CLllpUjY.js";import"./CartesianChart-DYlnZ2u0.js";import"./chartDataContext-BMZLJnb2.js";import"./CategoricalChart-BqHwAD4v.js";import"./CartesianAxis-XSvikrxb.js";import"./tags-1ets24TJ.js";import"./Layer-D0v9KyCV.js";import"./Text-oLtMopmd.js";import"./ZIndexLayer-rDT9BLxy.js";import"./Label-yOCy1oGJ.js";import"./types-mog1rw8M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DduirTVo.js";import"./Rectangle-4WLlqrhH.js";import"./useAnimationId-MHZfR9lR.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DppmQHeY.js";import"./tooltipContext-DN_1gTWp.js";import"./ErrorBarContext-ByY8Q3XN.js";import"./activeStyles-D5UiDrLI.js";import"./SetGraphicalItem-D8YlIZgn.js";import"./getZIndexFromUnknown-DY-N93at.js";import"./useEffectiveDataKey-BVeLpo_A.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
