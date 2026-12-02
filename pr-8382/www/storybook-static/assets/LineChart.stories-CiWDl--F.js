import{r as i,R as e}from"./iframe-Dj_jyNx9.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CUuafLbj.js";import{R as C}from"./zIndexSlice-BweGKyOq.js";import{L as s}from"./Line-CXKzK9Ob.js";import{X as p}from"./XAxis-B7D7geMR.js";import{T as c}from"./Tooltip-BTIlIlor.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D-0V28Kd.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./axisSelectors-CQ2jeVxW.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B3wD0meM.js";import"./index-XDyR4fYS.js";import"./index-BHWWOqam.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./getRadiusAndStrokeWidthFromDot-B5OseHYW.js";import"./Layer-0zn_caeS.js";import"./Curve-CUbJnxiZ.js";import"./types-Bs21hPlZ.js";import"./step-Bzut3sQT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dz8G3Bk5.js";import"./dataEntryStyles-B7bAlb4j.js";import"./Label-Ch_p7Wue.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./ActivePoints-BO1j-2mo.js";import"./Dot-CT-diDX8.js";import"./activeStyles-DKAjBg0h.js";import"./useAnimationId-Cj56bE-D.js";import"./Symbols-DpUhSFS5.js";import"./symbol-DlGq23zT.js";import"./ErrorBarContext-C3q5QobQ.js";import"./SetGraphicalItem-Bc-2e3rW.js";import"./ActiveShapeUtils-w3zl02UW.js";import"./useEffectiveDataKey-Bpited_n.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DYGxnNFK.js";import"./uniqBy-B_z58sRf.js";import"./iteratee-BECqPkZ3.js";import"./isArguments-D_mRQkS-.js";import"./Cross-gxFS-eXH.js";import"./Rectangle-Dt2mGkGx.js";import"./util-Dxo8gN5i.js";import"./Sector-DGysZywB.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
