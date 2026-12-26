import{R as t}from"./iframe-CtKDf9gk.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dc910ahe.js";import{B as p}from"./BarChart-FR7_T7Ho.js";import{X as l}from"./XAxis-DGBgS73Z.js";import{Y as h}from"./YAxis-w4bVpzG-.js";import{B as x}from"./Brush-UXW6VHxw.js";import{B as c}from"./Bar--wSBwiPr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bxi_Erl9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BwCOsLkU.js";import"./index-C1QX9NCG.js";import"./index-Cw_nk4pS.js";import"./RechartsWrapper-DHFI_VpD.js";import"./axisSelectors-r6whePwW.js";import"./polarAxisSelectors-DtdUqSXJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dg-WEc2u.js";import"./index-DvAZ-0xk.js";import"./renderedTicksSlice-AUUKkw4k.js";import"./index-CPlbUzZW.js";import"./fillDefinitions-XtS08d0f.js";import"./CartesianChart-B-rI_RQh.js";import"./chartDataContext-BlWMGBQe.js";import"./CategoricalChart-Br1XjfS4.js";import"./CartesianAxis-Csgn11wr.js";import"./tags-1ets24TJ.js";import"./Layer-CC40YXS2.js";import"./Text-CmZn3p4y.js";import"./ZIndexLayer-DeL8uJDd.js";import"./Label-DNlEYC3d.js";import"./types-BOFysFyM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-B2Zc8Co8.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-COd-jwJM.js";import"./Rectangle-B7rRdfup.js";import"./useAnimationId-aUZ3vA87.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsLqfc8w.js";import"./tooltipContext-uKma-WyM.js";import"./ErrorBarContext-533rci1Z.js";import"./activeStyles-p66YbNbd.js";import"./SetGraphicalItem-fwPUAd15.js";import"./getZIndexFromUnknown-oYR62DrP.js";import"./useEffectiveDataKey-Crdl2isZ.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
