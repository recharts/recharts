import{r as g,R as e}from"./iframe-CUSbe4ub.js";import{B as s}from"./Brush-3vLrT05c.js";import{R as B}from"./zIndexSlice-CmOK1ko4.js";import{C as p}from"./ComposedChart-jbsJAa57.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-DEwTGCXf.js";import{L as D}from"./LineChart-v2qBYKgR.js";import{R as m}from"./ReferenceLine-CVHCQ8yY.js";import{C as d}from"./CartesianGrid-CrWt-w08.js";import{X as S}from"./XAxis-DEcKYjCp.js";import{Y as A}from"./YAxis-0k1mqaAB.js";import{L as R}from"./Legend-wd8_G05S.js";import{T as w}from"./Tooltip-CWeaoZQw.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-i2wq7CbD.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./chartDataContext-JTrCRj9k.js";import"./RechartsWrapper-Baj-kcT7.js";import"./axisSelectors-THeD19Vk.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./getTicks-B8mudKBU.js";import"./CategoricalChart-BQicrq7H.js";import"./CartesianChart-DtYXhfla.js";import"./once-Cymp7K-m.js";import"./Curve-C-mXbnPL.js";import"./types-Dkq0YXSG.js";import"./step-Dryr6jsZ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-U0Eh2UHC.js";import"./dataEntryStyles-CH2Av9ck.js";import"./Label-BYo66Wkp.js";import"./ActivePoints-pA97X0W1.js";import"./Dot-BEIqwK89.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./activeStyles-CKBp_SfU.js";import"./ErrorBarContext-CdvvzSTr.js";import"./SetGraphicalItem-D_ehySEa.js";import"./useIsDotOffScreen-BsA6VaCc.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./useEffectiveDataKey-2rKIU0tz.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ed2HmkZN.js";import"./Rectangle-BYp3zzqw.js";import"./util-Dxo8gN5i.js";import"./Sector-bEYsH3Ci.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (_args: Args) => {
    const [startIndex, setStartIndex] = useState<number | undefined>(2);
    const [endIndex, setEndIndex] = useState<number | undefined>(5);
    return <>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={pageData}>
            <Line dataKey="uv" isAnimationActive={false} />

            <Brush startIndex={startIndex} endIndex={endIndex} onChange={e => {
            setEndIndex(e.endIndex);
            setStartIndex(e.startIndex);
          }} alwaysShowText />
          </ComposedChart>
        </ResponsiveContainer>
        <input type="number" aria-label="startIndex" value={startIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setStartIndex(num);
      }} />
        <input aria-label="endIndex" value={endIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setEndIndex(num);
      }} />
      </>;
  }
}`,...(x=(C=a.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var E,I,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData} margin={{
      top: 0,
      right: 0,
      left: 0,
      bottom: 0
    }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
        r: 8
      }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <ReferenceLine stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
        <Brush dataKey="name">
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
        <Tooltip />
      </ComposedChart>;
  }
}`,...(f=(I=o.parameters)==null?void 0:I.docs)==null?void 0:f.source}}};var L,b,K;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData}>
        <Brush>
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
      </ComposedChart>;
  }
}`,...(K=(b=i.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,i as NoChartBrush,o as PanoramicBrush,qe as __namedExportsOrder,je as default};
