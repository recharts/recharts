import{R as t}from"./iframe-E7CPHPzi.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D33mr6wa.js";import{B as p}from"./BarChart-Du0Fm0Qg.js";import{X as l}from"./XAxis-CW0sap9A.js";import{Y as h}from"./YAxis-DKjcMIYt.js";import{B as x}from"./Brush-By1SWlLe.js";import{B as c}from"./Bar-3kf1kvj4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./RechartsWrapper-BfPIHLsp.js";import"./axisSelectors-kh6NpiQf.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B00-9rTI.js";import"./index-Ersdtiir.js";import"./index-DaT_dwJ0.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./CartesianAxis-DLDVjEHT.js";import"./Layer-DRsF9OJ4.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./Label-I0u_bH3p.js";import"./types-Bh_xuzQz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Bks_dNSd.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-i8Vrak.js";import"./useAnimationId-Cd8whVDW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./tooltipContext-EfClTMBY.js";import"./ErrorBarContext-D1OkKx2v.js";import"./activeStyles-CqqOrfUT.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./getZIndexFromUnknown-CPAJOLO1.js";import"./useEffectiveDataKey-Bz9DT4DO.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./omit-DH36UH6J.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
