import{R as t}from"./iframe-DjEsjjeD.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BUN22SHM.js";import{B as p}from"./BarChart-DPF-HL1E.js";import{X as l}from"./XAxis-DrBOxCES.js";import{Y as h}from"./YAxis-DrwgToh-.js";import{B as x}from"./Brush-ChTgZ5tf.js";import{B as c}from"./Bar-Ciywf-7X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./RechartsWrapper-BmoaZIPh.js";import"./axisSelectors-DX_YMat_.js";import"./viewport-D0pbKgUB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CMN38QhF.js";import"./index-C2lj20R4.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./Layer-CmKqPBI7.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./Label-CpPUBAdY.js";import"./types-DkM8krWp.js";import"./getTicks-BLh4-UMa.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-TjUZ-xNO.js";import"./Rectangle-yNf9xGmb.js";import"./useAnimationId-DtKP4ECr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C_VGqoip.js";import"./tooltipContext-NK1Ip3GE.js";import"./ErrorBarContext-DHqaMNb9.js";import"./activeRowSelectors-2PaIKXJb.js";import"./activeStyles-BEBYnh03.js";import"./SetGraphicalItem-DnX7t-On.js";import"./getZIndexFromUnknown-C-yvHYMJ.js";import"./useEffectiveDataKey-V_O3tiSR.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
