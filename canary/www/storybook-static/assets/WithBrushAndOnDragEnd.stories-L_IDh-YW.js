import{R as t}from"./iframe-CVP-6tjf.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C-FtamHp.js";import{B as p}from"./BarChart-nEdOPZzG.js";import{X as l}from"./XAxis-BNE_O94A.js";import{Y as h}from"./YAxis-w_Z4vCl8.js";import{B as x}from"./Brush-DgsnKLtt.js";import{B as c}from"./Bar-CGf1jPdI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9H8fo_Vr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSznr2Ua.js";import"./index-DmtiJJeX.js";import"./index-Bk2-HCqo.js";import"./RechartsWrapper-7d20l7gF.js";import"./axisSelectors-DkZeqBTp.js";import"./polarAxisSelectors-Db-tsPAa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BCBcUY_9.js";import"./index-CuAou5di.js";import"./index-DZQiVcoK.js";import"./renderedTicksSlice-BPtrZhZ0.js";import"./index-WbrQeOGs.js";import"./fillDefinitions-BTkoRvsO.js";import"./CartesianChart-dRmvHJt2.js";import"./chartDataContext-CH-0DVgG.js";import"./CategoricalChart-xNRKppkz.js";import"./CartesianAxis-CAXeKkOm.js";import"./Layer-Bfe63ujy.js";import"./Text-CqwDzQI1.js";import"./ZIndexLayer-BDRsBXxF.js";import"./Label-Cl_sKhZn.js";import"./types-CH2cDhZe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-D1P6y-JJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C1TBKI55.js";import"./useAnimationId-D5Z6cxAZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DdfwM2Sz.js";import"./tooltipContext-2iqFCq7r.js";import"./ErrorBarContext-gnADMTqr.js";import"./activeStyles-GtDn1h_z.js";import"./SetGraphicalItem-CZc-2uZH.js";import"./getZIndexFromUnknown-CpWjPcTV.js";import"./useEffectiveDataKey-CJwqBpWL.js";import"./useZoomAwareAnimation-Dwsc4pPC.js";import"./omit-DnureSJj.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
