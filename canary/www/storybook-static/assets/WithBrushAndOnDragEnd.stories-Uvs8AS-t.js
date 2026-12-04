import{R as t}from"./iframe-BBzanN8k.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-cFjwfXIR.js";import{B as p}from"./BarChart-BJ0pSZ7J.js";import{X as l}from"./XAxis-BUQpBu7N.js";import{Y as h}from"./YAxis-BF4rxbeD.js";import{B as x}from"./Brush-fCDV2PlW.js";import{B as c}from"./Bar-CzGVKBd0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-32Oiji43.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./RechartsWrapper-C_udMZoZ.js";import"./axisSelectors-B_MOE-tS.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6T6vF5m.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./CartesianAxis-B6BN_L1j.js";import"./Layer-B7gO5TWi.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./Label-CH3_4WLq.js";import"./types-B0qAzGw7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BoFniryL.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-_PcjlQ.js";import"./useAnimationId-6CLyznB1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./tooltipContext-DF4ThUUg.js";import"./ErrorBarContext-CzPaz9KF.js";import"./activeStyles-DaO2yu8P.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./getZIndexFromUnknown-CRJM_Nr5.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./omit-B7_fK25y.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
