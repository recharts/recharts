import{R as t}from"./iframe-B92na48I.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DW3y1ABj.js";import{B as p}from"./BarChart-DEwI5eGF.js";import{X as l}from"./XAxis-CxZvJIOE.js";import{Y as h}from"./YAxis-EydTEFfS.js";import{B as x}from"./Brush-CF1SxB7r.js";import{B as c}from"./Bar-DrqIxvCP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DHZF0air.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Hqt_jeL3.js";import"./index-St5GVOCn.js";import"./index-BUP1LnQ-.js";import"./RechartsWrapper-Byb9LK0l.js";import"./axisSelectors-DxYk_FL0.js";import"./polarAxisSelectors-Bl0uaXnM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-oWGp4X9q.js";import"./index-Ctl_6pfh.js";import"./index-CaF59ucd.js";import"./renderedTicksSlice-D4V2BRFh.js";import"./index-CvqTBBls.js";import"./fillDefinitions-EDWQam_6.js";import"./CartesianChart-CHKvVOda.js";import"./chartDataContext-CFBlzNQB.js";import"./CategoricalChart-DpOaLd4g.js";import"./CartesianAxis-ou2TV1V0.js";import"./Layer-CSkMjc0P.js";import"./Text-BPGN8Jd5.js";import"./ZIndexLayer-CNpsMA2k.js";import"./Label-Crpjx1ju.js";import"./types-UmPV5Hpb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BgU-ys9D.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-XQDMAnFT.js";import"./useAnimationId-OzC2qqWk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-V0Ex0b07.js";import"./tooltipContext-BlHiToFs.js";import"./ErrorBarContext-DSmI776o.js";import"./activeStyles-Cm2KRlBC.js";import"./SetGraphicalItem-DMiaCKvC.js";import"./getZIndexFromUnknown-DJP-pgxg.js";import"./useEffectiveDataKey-CnYzPBM7.js";import"./omit-DPuzZ9IG.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
