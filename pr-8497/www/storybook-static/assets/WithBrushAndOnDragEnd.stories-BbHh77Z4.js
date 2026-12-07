import{R as t}from"./iframe-DZfJTIw5.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D367QOeS.js";import{B as p}from"./BarChart-CGSVaH9y.js";import{X as l}from"./XAxis-_3_5SKUf.js";import{Y as h}from"./YAxis-DmoDHip2.js";import{B as x}from"./Brush-DvTCgwPM.js";import{B as c}from"./Bar-DIbWFmH7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-VdIrAHVm.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DtDLN2J2.js";import"./index-C-BlHFhq.js";import"./index-Djj6N2wC.js";import"./RechartsWrapper-BEpzi2wv.js";import"./axisSelectors-DQQ2XRDG.js";import"./polarAxisSelectors-9RuZC31O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bsd-0iIx.js";import"./index-BN7SKSKb.js";import"./index-CtNa1L9u.js";import"./renderedTicksSlice-BxobEBa_.js";import"./index-Cuoh9Zc5.js";import"./fillDefinitions-DZb5YOkT.js";import"./CartesianChart-zD24zNja.js";import"./chartDataContext-Bix_x1zR.js";import"./CategoricalChart-BCTl5kZt.js";import"./CartesianAxis-D6RAxW2s.js";import"./Layer-B8c99vFy.js";import"./Text-BQ0n2fZH.js";import"./ZIndexLayer-DUU0vSL6.js";import"./Label-QsOIE7RM.js";import"./types-Df2-yJs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-C9umQAxh.js";import"./Rectangle-FPaNB4Xd.js";import"./useAnimationId-CnkN0GWo.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CCxREJgy.js";import"./tooltipContext-JWS9-eXx.js";import"./ErrorBarContext-BMyx3_cT.js";import"./activeStyles-DXo_cwT8.js";import"./SetGraphicalItem-N1IQmC9t.js";import"./getZIndexFromUnknown-rvKyPw7M.js";import"./useEffectiveDataKey-LrghfKU9.js";import"./useZoomAwareAnimation-BiA7zD04.js";import"./omit-ArNjP_3Y.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
