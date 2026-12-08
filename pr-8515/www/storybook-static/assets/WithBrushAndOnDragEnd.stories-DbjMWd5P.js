import{R as t}from"./iframe-CdZ8CV-1.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CmU-HCBm.js";import{B as p}from"./BarChart-DMrlVL8z.js";import{X as l}from"./XAxis-CMAQFSQP.js";import{Y as h}from"./YAxis-DELNaYCY.js";import{B as x}from"./Brush-9CnyXy2e.js";import{B as c}from"./Bar-BmsCmEi7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckv2l1Q3.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BY-Tpmmx.js";import"./index-FJYY8UYc.js";import"./index-bcAh3pS8.js";import"./RechartsWrapper-aIYCwNIW.js";import"./axisSelectors-DTOzoqSU.js";import"./polarAxisSelectors-DgO8ktTG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DvoF5pG8.js";import"./index-DdwGlbUX.js";import"./index-Cu9M65AJ.js";import"./renderedTicksSlice-C6SUCZcL.js";import"./index-lHU2o6tX.js";import"./fillDefinitions-OJOasU9E.js";import"./CartesianChart-Bp2-8j-C.js";import"./chartDataContext-Yk6e8o3j.js";import"./CategoricalChart-DMwZcj__.js";import"./CartesianAxis-BseI0RSa.js";import"./Layer-DQqaVzQd.js";import"./Text-5l9rETpk.js";import"./ZIndexLayer-D7zg8SQR.js";import"./Label-DmODux2E.js";import"./types-DF7mwfYe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-B0PEN8yC.js";import"./Rectangle-DyOUmFUa.js";import"./useAnimationId-DcLOdUvl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-8hNIQrT8.js";import"./tooltipContext-CcEjYta4.js";import"./ErrorBarContext-Bw0V28-i.js";import"./activeStyles-izdLFOTW.js";import"./SetGraphicalItem-B2fCsXus.js";import"./getZIndexFromUnknown-m4N1DR79.js";import"./useEffectiveDataKey-C5e5Tmid.js";import"./useZoomAwareAnimation-CyDcwoc3.js";import"./omit-DzP0NfU5.js";import"./isArguments-D1a28D0b.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
