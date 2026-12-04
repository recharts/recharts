import{R as t}from"./iframe-DyBV2mI_.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DLfQjP_w.js";import{B as p}from"./BarChart-BzzYpI7N.js";import{X as l}from"./XAxis-BbyLJeEy.js";import{Y as h}from"./YAxis-Chcdw-Xp.js";import{B as x}from"./Brush-BX05wojn.js";import{B as c}from"./Bar-COQ5nAsH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CDX6pAov.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-FB-WAGaG.js";import"./index-Dt6eFUPw.js";import"./index-BVPnsByl.js";import"./RechartsWrapper-BIsW3x3q.js";import"./axisSelectors-BQ1z9j9P.js";import"./polarAxisSelectors-DzNhBx7U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7JpMUGO3.js";import"./index-DRD6jef1.js";import"./index-dAAr4Ymw.js";import"./renderedTicksSlice--l3f3Bwo.js";import"./index-BaK4wFtT.js";import"./fillDefinitions-CW2CjTmB.js";import"./CartesianChart-BrnS5PnU.js";import"./chartDataContext-OhPEEELT.js";import"./CategoricalChart-CeOKTw1D.js";import"./CartesianAxis-CBan6fv_.js";import"./Layer-Dx0NtBQ5.js";import"./Text-BS3g4wrc.js";import"./ZIndexLayer-1JmuSZOQ.js";import"./Label-62X-Fp1o.js";import"./types-Blkc_O9S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-C6zY_ed5.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DiQddJAK.js";import"./useAnimationId-D4-u5QNn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPiHb3xD.js";import"./tooltipContext-CJ0AFRxE.js";import"./ErrorBarContext-B7O_0930.js";import"./activeStyles-DbxuyozD.js";import"./SetGraphicalItem-C7b2sY1B.js";import"./getZIndexFromUnknown-RbvuV5vQ.js";import"./useEffectiveDataKey-DcDuexdL.js";import"./useZoomAwareAnimation-dxsJOMhW.js";import"./omit-d06MGsjf.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
