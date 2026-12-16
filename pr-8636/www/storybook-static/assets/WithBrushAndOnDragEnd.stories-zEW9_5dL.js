import{R as t}from"./iframe-Dsf4R1hi.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-a35ZYKWU.js";import{B as p}from"./BarChart-94ZbD1Fr.js";import{X as l}from"./XAxis-GFcVOwYA.js";import{Y as h}from"./YAxis-D8Vg1jik.js";import{B as x}from"./Brush-C6VPEtPY.js";import{B as c}from"./Bar-Do7kwSpD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./RechartsWrapper-BSmF3N5n.js";import"./axisSelectors-B4NF4FwL.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bn0oCcIa.js";import"./index-JMu7Zzfv.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./CartesianAxis-WlR_Etmx.js";import"./tags-1ets24TJ.js";import"./Layer-Dn7bSIgO.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./Label-C__drpTz.js";import"./types-strryqAR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-5361uwQc.js";import"./Rectangle-D9GWBJpK.js";import"./useAnimationId-cXl8wPCF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./tooltipContext-CZW5IxQT.js";import"./ErrorBarContext-DRldiGGC.js";import"./activeStyles-CZGcldC2.js";import"./SetGraphicalItem-C32F-IcU.js";import"./getZIndexFromUnknown-C-p84AGA.js";import"./useEffectiveDataKey-BUYvxRNY.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
