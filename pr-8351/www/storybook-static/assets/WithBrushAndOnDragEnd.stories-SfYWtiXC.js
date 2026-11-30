import{R as t}from"./iframe-DGpydBRS.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CSfHXNZL.js";import{B as p}from"./BarChart-ArZsTy9I.js";import{X as l}from"./XAxis-DSquEEJY.js";import{Y as h}from"./YAxis-CxhcPaD8.js";import{B as x}from"./Brush-CmkySKLy.js";import{B as c}from"./Bar-BWw_QMRT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiMyXUkr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-fCOynwQ0.js";import"./index-CWRM2hM6.js";import"./index-CsLNsi4p.js";import"./RechartsWrapper-CzvwkwrF.js";import"./axisSelectors-CMM1iHSI.js";import"./polarAxisSelectors-B8sjy7Dp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bpjc8bNk.js";import"./index-C6jv6x9o.js";import"./index-Bt8X7UMl.js";import"./renderedTicksSlice-QrlVBCZA.js";import"./index-RmSVpRLj.js";import"./fillDefinitions-DMvLYfWA.js";import"./CartesianChart-CHsSdF_z.js";import"./chartDataContext-BRFzdDXM.js";import"./CategoricalChart-CStB4SO8.js";import"./CartesianAxis-wIJTfZXc.js";import"./Layer-Caipigic.js";import"./Text-CKNS-CXa.js";import"./ZIndexLayer-B9wln-bc.js";import"./Label-Cny6kGcP.js";import"./types-YXtUh4DU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-DwQoIkvM.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cp8htT9g.js";import"./useAnimationId-CfwzM10p.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYH3ugyg.js";import"./tooltipContext-Brrd3lfI.js";import"./ErrorBarContext-BhhQD29j.js";import"./activeStyles-CLv-QTNf.js";import"./SetGraphicalItem-DX1y49cD.js";import"./getZIndexFromUnknown-D0W0BRVl.js";import"./useEffectiveDataKey-xJjHDo4_.js";import"./omit-CorbIFns.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
