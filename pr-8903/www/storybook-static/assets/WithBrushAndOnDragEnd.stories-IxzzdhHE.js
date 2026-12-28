import{R as t}from"./iframe-CUSbe4ub.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CmOK1ko4.js";import{B as p}from"./BarChart-C3Qv3S2g.js";import{X as l}from"./XAxis-DEcKYjCp.js";import{Y as h}from"./YAxis-0k1mqaAB.js";import{B as x}from"./Brush-3vLrT05c.js";import{B as c}from"./Bar-DP1fEYyG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./RechartsWrapper-Baj-kcT7.js";import"./axisSelectors-THeD19Vk.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./Layer-i2wq7CbD.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./Label-BYo66Wkp.js";import"./types-Dkq0YXSG.js";import"./getTicks-B8mudKBU.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CH2Av9ck.js";import"./Rectangle-BYp3zzqw.js";import"./useAnimationId-U0Eh2UHC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./tooltipContext-BRRf2XFn.js";import"./ErrorBarContext-CdvvzSTr.js";import"./activeRowSelectors-DUDDJ3D0.js";import"./activeStyles-CKBp_SfU.js";import"./SetGraphicalItem-D_ehySEa.js";import"./getZIndexFromUnknown-CRfdrRR7.js";import"./useEffectiveDataKey-2rKIU0tz.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
