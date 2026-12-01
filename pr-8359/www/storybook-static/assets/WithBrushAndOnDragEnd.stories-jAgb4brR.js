import{R as t}from"./iframe-BYw1vQXE.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BiuY3UCH.js";import{B as p}from"./BarChart-w8Yc3v7B.js";import{X as l}from"./XAxis-DvaNBfvP.js";import{Y as h}from"./YAxis-Bh1-84hh.js";import{B as x}from"./Brush-D0vahlLX.js";import{B as c}from"./Bar-CxBlN_sZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./RechartsWrapper-CBQAwB35.js";import"./axisSelectors-YWnrHoUe.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CwzVd2il.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./CartesianAxis-CeaxSTqW.js";import"./Layer-CYxANzaP.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./Label-CaQT8rnQ.js";import"./types--0kwafPt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-CuFbejt8.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-bm7EZpPL.js";import"./useAnimationId-Bx_BE1g1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./tooltipContext-DjJeY_WD.js";import"./ErrorBarContext-iBXzlKYg.js";import"./activeStyles-COisyOAW.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./getZIndexFromUnknown-CpBGCTPm.js";import"./useEffectiveDataKey-peqDNkXf.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./omit-CVnogmmg.js";import"./isArguments-yB-y1yaH.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
