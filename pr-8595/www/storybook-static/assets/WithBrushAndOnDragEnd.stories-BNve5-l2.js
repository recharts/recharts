import{R as t}from"./iframe-270o8fRF.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-8CmFnx-v.js";import{B as p}from"./BarChart-DqV2llSX.js";import{X as l}from"./XAxis-DJFDqFXl.js";import{Y as h}from"./YAxis-C_g3Bt-s.js";import{B as x}from"./Brush-CO58KgER.js";import{B as c}from"./Bar-BJTpOhmk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjLv_mo_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_Za_naH.js";import"./index-Cg4DUcLA.js";import"./index-DMBuWWFU.js";import"./RechartsWrapper-BDP0j2r9.js";import"./axisSelectors-BHb8LXr8.js";import"./polarAxisSelectors-BOeLI5I6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DZg1f8yJ.js";import"./index-BIWZ481s.js";import"./renderedTicksSlice-C_BJymPs.js";import"./index-EjjQEn7K.js";import"./fillDefinitions-eQ9outAy.js";import"./CartesianChart-COOEt3_X.js";import"./chartDataContext-CENL9rBJ.js";import"./CategoricalChart-BN00J4LX.js";import"./CartesianAxis-D43J3HTu.js";import"./tags-1ets24TJ.js";import"./Layer-WXMbdtW-.js";import"./Text-DPdZ8_YB.js";import"./ZIndexLayer-BgdQOZcl.js";import"./Label-DOzauIyW.js";import"./types-DLlGyLV-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-dMse4r3n.js";import"./Rectangle-BhyhM9g7.js";import"./useAnimationId-D-_tUqe3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iMnBXZ_G.js";import"./tooltipContext-dBrEwP2v.js";import"./ErrorBarContext-B37ddQSZ.js";import"./activeStyles-DczMtoVN.js";import"./SetGraphicalItem-Cjw1vAFu.js";import"./getZIndexFromUnknown-C6rNw-XT.js";import"./useEffectiveDataKey-Buclxaca.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
