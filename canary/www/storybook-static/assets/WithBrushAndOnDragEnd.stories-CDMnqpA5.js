import{R as t}from"./iframe-C_J7XnBE.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ByreKK3A.js";import{B as p}from"./BarChart-Dhp-vPZ_.js";import{X as l}from"./XAxis-Dgr-lQ8A.js";import{Y as h}from"./YAxis-B6NwUvD5.js";import{B as x}from"./Brush-DYxEp_tM.js";import{B as c}from"./Bar-gEDGer0x.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxXNlIcp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BVLz91Mr.js";import"./index-BCcP4THf.js";import"./index-Y3cvZYhP.js";import"./RechartsWrapper-CqYxhCwe.js";import"./axisSelectors-BWuQbjYG.js";import"./polarAxisSelectors-CnmbRbS2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BGBcoE8z.js";import"./index-CYeH3who.js";import"./renderedTicksSlice-K-1X2j0f.js";import"./index-Z0q_YEAG.js";import"./fillDefinitions-dx86vhil.js";import"./CartesianChart-DbzXeVnr.js";import"./chartDataContext-BXAdyThn.js";import"./CategoricalChart-DaOZywDA.js";import"./CartesianAxis-gb3Q86Pn.js";import"./tags-1ets24TJ.js";import"./Layer-DRo_QJJQ.js";import"./Text-CGwrZlci.js";import"./ZIndexLayer-D8aSAKS1.js";import"./Label-CPvD7v5o.js";import"./types-ps1qSV4B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-n-D8Cf0Q.js";import"./Rectangle-D2xL0Rtc.js";import"./useAnimationId-B4bjjAC2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TYirxnrJ.js";import"./tooltipContext-BImSoRW5.js";import"./ErrorBarContext-bb6aMmGO.js";import"./activeStyles-C3mgvGmO.js";import"./SetGraphicalItem-BXCAmgTJ.js";import"./getZIndexFromUnknown-BO8IcXR4.js";import"./useEffectiveDataKey-Bsd4PnGp.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
