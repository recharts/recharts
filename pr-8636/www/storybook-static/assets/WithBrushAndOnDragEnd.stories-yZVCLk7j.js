import{R as t}from"./iframe-s0_rf7DW.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ClQZSm01.js";import{B as p}from"./BarChart-CXx4_Mj6.js";import{X as l}from"./XAxis-CQT3AvFN.js";import{Y as h}from"./YAxis-8CVfsKcU.js";import{B as x}from"./Brush-AhlgOGbC.js";import{B as c}from"./Bar-C1pPwuu0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMPAgU1Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BFCeX3_I.js";import"./index-BDRz3qNv.js";import"./index-Cxc_-QFc.js";import"./RechartsWrapper-DO0f9c_t.js";import"./axisSelectors-BoLTL0gn.js";import"./polarAxisSelectors-RRafStiz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrYwCV7U.js";import"./index-mZIS-i6P.js";import"./renderedTicksSlice-CFVNfHf6.js";import"./index-DxxcpnVi.js";import"./fillDefinitions-BMcMykjQ.js";import"./CartesianChart-ILYAqc1h.js";import"./chartDataContext-DQuRaVoy.js";import"./CategoricalChart-CFh0YvgB.js";import"./CartesianAxis-Cz9CVMKx.js";import"./tags-1ets24TJ.js";import"./Layer-BI3ZjebK.js";import"./Text-C2IxLeCO.js";import"./ZIndexLayer-7z1IFK8v.js";import"./Label-BeCHlpuy.js";import"./types-DU8iLrzR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BxMnQaaZ.js";import"./Rectangle-C1QrYNsO.js";import"./useAnimationId-I-VaF6qS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CY3-kOUW.js";import"./tooltipContext-CZg8uLoX.js";import"./ErrorBarContext-2Y3zQM6q.js";import"./activeStyles-B_hFqDL2.js";import"./SetGraphicalItem-ZGG7Le43.js";import"./getZIndexFromUnknown-BFT887Cq.js";import"./useEffectiveDataKey-DaDHvW15.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
