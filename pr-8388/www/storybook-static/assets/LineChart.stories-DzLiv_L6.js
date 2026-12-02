import{r as i,R as e}from"./iframe-Bhv6Ivh7.js";import{L as m}from"./LineChartArgs-_4Tl32i6.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-C-UOxsr-.js";import{R as C}from"./zIndexSlice-BGSrxzSL.js";import{L as s}from"./Line-BCfLQO5O.js";import{X as p}from"./XAxis-Dcx-PX5p.js";import{T as c}from"./Tooltip-CHFu3Kno.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-n7CwVPln.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./axisSelectors-Dm9VYkR7.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DflXTVq6.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./getRadiusAndStrokeWidthFromDot-BTS9pPd4.js";import"./Layer-BbisCJki.js";import"./Curve-Btivpzec.js";import"./types-PXk-_FJK.js";import"./step-BXPUqF_9.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D5YwYzFV.js";import"./dataEntryStyles-CXtKz3Gs.js";import"./Label-vTO5h2mE.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./ActivePoints-B8E0qZ8o.js";import"./Dot-gvqvg3Ii.js";import"./activeStyles-2a5MoTqI.js";import"./useAnimationId-ChmYqMUR.js";import"./Symbols-CMIaj3RX.js";import"./symbol-Cg9NAZdQ.js";import"./ErrorBarContext-gGiA9tf6.js";import"./SetGraphicalItem-Dr1MNmyO.js";import"./ActiveShapeUtils-GVehEF75.js";import"./useEffectiveDataKey-CcQwfML6.js";import"./CartesianAxis-D0GMwyVk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CFSTuOwk.js";import"./uniqBy-Bj8GhknM.js";import"./iteratee-CPFGkPSJ.js";import"./isArguments-D_mRQkS-.js";import"./Cross-iJEzdWhk.js";import"./Rectangle-Dve_VHES.js";import"./util-Dxo8gN5i.js";import"./Sector-BNi_y7qg.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
