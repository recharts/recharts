import{R as t}from"./iframe-Dzf52GVN.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-lLuRlu91.js";import{B as p}from"./BarChart-ZNrkVjd-.js";import{X as l}from"./XAxis-DpOss62N.js";import{Y as h}from"./YAxis-CpU6HTYY.js";import{B as x}from"./Brush-D7IwdI0B.js";import{B as c}from"./Bar-BEVd8bi1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cq8M0Ffl.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-EDx42SXt.js";import"./index-CE_sjjsF.js";import"./index-CxnY4Zdg.js";import"./RechartsWrapper-DRPKwCAa.js";import"./axisSelectors-DLniweCX.js";import"./polarAxisSelectors-CEdLnJR3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYQLgf80.js";import"./index-C8-afU5-.js";import"./renderedTicksSlice-CUXYRhsW.js";import"./index-CQ5oJLq8.js";import"./fillDefinitions-BNV8DS9A.js";import"./CartesianChart-DgrawDI0.js";import"./chartDataContext-BEBH-4v1.js";import"./CategoricalChart-UmFJkTst.js";import"./CartesianAxis-BBYLvXYz.js";import"./tags-1ets24TJ.js";import"./Layer-ZlAxxRLA.js";import"./Text-BnjCLxAy.js";import"./ZIndexLayer-DvUVfLYb.js";import"./Label-BpYgSszX.js";import"./types-BWBClRGB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-4qKKZxrR.js";import"./Rectangle-D2nbLjWx.js";import"./useAnimationId-27axDCfs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BZcDmbQ7.js";import"./tooltipContext-WOVvGjSk.js";import"./ErrorBarContext-DTLLBGCA.js";import"./activeRowSelectors-D5fOQbiN.js";import"./activeStyles-B8t27We2.js";import"./SetGraphicalItem-BdLFw4GC.js";import"./getZIndexFromUnknown-DuccCRgs.js";import"./useEffectiveDataKey-DcRq34iR.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
