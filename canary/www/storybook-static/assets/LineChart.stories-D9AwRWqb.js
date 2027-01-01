import{r as i,R as e}from"./iframe-CzRqf1VG.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-7Rq9UciY.js";import{R as C}from"./zIndexSlice-dm2tYaTO.js";import{L as s}from"./Line-Cb6FzxTU.js";import{X as p}from"./XAxis-BqdG6Bkk.js";import{T as c}from"./Tooltip-DlSVz589.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-h-0P6gFS.js";import"./resolveDefaultProps-D24ogZDc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C-0n85Li.js";import"./redux-toolkit.esm-CcU1rvlY.js";import"./index-CATk9euX.js";import"./index-G97c_3XR.js";import"./viewport-fiTXw5ds.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BVWQRdM2.js";import"./index-CfbmfIQm.js";import"./renderedTicksSlice-C0irHMiY.js";import"./index-aa8QseeC.js";import"./fillDefinitions-BHTBhBkJ.js";import"./CartesianChart-DmifJm7b.js";import"./chartDataContext-BSYWW9RP.js";import"./CategoricalChart-1mDvBA9Y.js";import"./once-Cymp7K-m.js";import"./Layer-D8nKJeCI.js";import"./Curve-DX1b1yVd.js";import"./types-BDhzc4gc.js";import"./step-BK1DSkvD.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Dbtlsz0S.js";import"./useAnimationId-CCMTw3EL.js";import"./dataEntryStyles-8pdNPTLb.js";import"./Label-JEg1r5ST.js";import"./Text-BO1E4dF1.js";import"./ZIndexLayer-DhLhucrU.js";import"./ActivePoints-Dm4WoLW2.js";import"./Dot-B338owqj.js";import"./Symbols-MV7jYYQy.js";import"./symbol-DETzyOk2.js";import"./activeStyles-DI5P6US1.js";import"./ErrorBarContext-Cmq8WBOF.js";import"./SetGraphicalItem-diJxBfLt.js";import"./useIsDotOffScreen-BamiRjJ8.js";import"./ActiveShapeUtils-CV6ow5jK.js";import"./useEffectiveDataKey-DQ_1PJF9.js";import"./CartesianAxis-BLSGureN.js";import"./tags-1ets24TJ.js";import"./getTicks-B8JcWAiP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BfL4gDDr.js";import"./Rectangle-4h1G0n0L.js";import"./util-Dxo8gN5i.js";import"./Sector-BlTwXIK4.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};
