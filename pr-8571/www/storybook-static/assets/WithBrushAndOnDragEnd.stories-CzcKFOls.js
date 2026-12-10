import{R as t}from"./iframe--UuyRERj.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B5n7GjQ-.js";import{B as p}from"./BarChart-CvG-CeLz.js";import{X as l}from"./XAxis-DFbZo59S.js";import{Y as h}from"./YAxis-D9Z4KRKb.js";import{B as x}from"./Brush-h76_c6e6.js";import{B as c}from"./Bar-Bet1eq5k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbucHmTZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BOZ4Wwfx.js";import"./index-BHU3mp2Z.js";import"./index-D5U73YV_.js";import"./RechartsWrapper-D5rdYYeG.js";import"./axisSelectors-CtRXKw0L.js";import"./polarAxisSelectors-CvKBFLic.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnA5D13D.js";import"./index-C6sD-Z8z.js";import"./renderedTicksSlice-CoQvOnOx.js";import"./index-Bh-D7Ol0.js";import"./fillDefinitions-66E_OzaM.js";import"./CartesianChart-DZcyOivp.js";import"./chartDataContext-B73dBLeh.js";import"./CategoricalChart-D0rty2h-.js";import"./CartesianAxis-Bkzglt8X.js";import"./tags-1ets24TJ.js";import"./Layer-BZn3XUZm.js";import"./Text-CIQ7w_ge.js";import"./ZIndexLayer-D3kvkm1s.js";import"./Label-D0d-GNkI.js";import"./types-B9590-h_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DC99ItmK.js";import"./Rectangle-DgcV1lp0.js";import"./useAnimationId-DXNvmcM1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C72gh34d.js";import"./tooltipContext-C1aZ-OET.js";import"./ErrorBarContext-CIf-x85_.js";import"./activeStyles-DbNOpgUx.js";import"./SetGraphicalItem-BLJpGRph.js";import"./getZIndexFromUnknown-pKLNu7Lg.js";import"./useEffectiveDataKey-BiW6GRzU.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
