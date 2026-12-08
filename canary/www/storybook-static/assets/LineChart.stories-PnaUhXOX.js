import{r as i,R as e}from"./iframe-BcqZsjTO.js";import{L as m}from"./LineChartArgs-Db190lXF.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-B_BWxVwt.js";import{R as C}from"./zIndexSlice-cfroTAuE.js";import{L as s}from"./Line-BnIjdAQ_.js";import{X as p}from"./XAxis-CfGiz9fC.js";import{T as c}from"./Tooltip-3tJW7HuV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CkNHsYL7.js";import"./resolveDefaultProps-B-IXJGFr.js";import"./get-cmkoey9f.js";import"./axisSelectors-C-lTngRB.js";import"./redux-toolkit.esm-B7ZfOxFW.js";import"./index-CFKVC7gg.js";import"./index-BI5DIn_8.js";import"./polarAxisSelectors-CE7B_XEZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5qpdJFK.js";import"./index-B8x3kL28.js";import"./index-CH8RyzoC.js";import"./renderedTicksSlice-DL_K6Uft.js";import"./index-JFXGPfFk.js";import"./fillDefinitions-suK_LkZt.js";import"./CartesianChart-5hrkxVEv.js";import"./chartDataContext-D2dV_-Oi.js";import"./CategoricalChart-D37XK35U.js";import"./getRadiusAndStrokeWidthFromDot-eTm9YtI3.js";import"./Layer-BKsGy2av.js";import"./Curve-C8N7DgOM.js";import"./types-CfXFSA-T.js";import"./step-BRXIPJjj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BW0rilc7.js";import"./useAnimationId-5bcN8E98.js";import"./dataEntryStyles-DOOr7Nl7.js";import"./Label-DbcpUAKv.js";import"./Text-BbhTjt4c.js";import"./ZIndexLayer-r_BkmvU_.js";import"./ActivePoints-BDS898-D.js";import"./Dot-C4-mt3TJ.js";import"./activeStyles-C5sRR6Wp.js";import"./Symbols--l7g9Olq.js";import"./symbol-DLh4Xxdl.js";import"./ErrorBarContext-ru-3GiyE.js";import"./SetGraphicalItem-DjSitlxm.js";import"./ActiveShapeUtils-DCWezKZ0.js";import"./useEffectiveDataKey-C_0nSbll.js";import"./CartesianAxis-Dx_CoslD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-CbyIqNkj.js";import"./uniqBy-DAZ38UFB.js";import"./iteratee-BsIhTxVb.js";import"./isArguments-CdIeqfol.js";import"./Cross-DWFXkiVy.js";import"./Rectangle-AxBKUkVJ.js";import"./util-Dxo8gN5i.js";import"./Sector-BlUnHhCk.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Ke as __namedExportsOrder,we as default};
