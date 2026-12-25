import{r as i,R as e}from"./iframe-DTjqbfyA.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DhUZejBh.js";import{R as C}from"./zIndexSlice-DZ3R_LFj.js";import{L as s}from"./Line-BRT0hfz3.js";import{X as p}from"./XAxis-BU1--wtX.js";import{T as c}from"./Tooltip-qOcURyvr.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-3eP4JisM.js";import"./resolveDefaultProps-B0kn444V.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Dk16JoTW.js";import"./redux-toolkit.esm-BH7Cg4qa.js";import"./index-LDx_8Z0R.js";import"./index-6jtCpV-g.js";import"./polarAxisSelectors-CDlYddKv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BFECewlX.js";import"./index-s3Uo_vET.js";import"./renderedTicksSlice-BZcDGLcD.js";import"./index-cnCypJ2L.js";import"./fillDefinitions-CB0O3QAb.js";import"./CartesianChart-m4MM6kC5.js";import"./chartDataContext-CX0QsHdX.js";import"./CategoricalChart-Oi41I6IO.js";import"./useIsDotOffScreen-Bxfr1t-Z.js";import"./zoomAnimationRegistry-CiYuMdZM.js";import"./dataEntryStyles-BRXz9x4l.js";import"./Label-Co_kfbHj.js";import"./Text-C61NOu7J.js";import"./ZIndexLayer-BWiT4ygf.js";import"./Layer-BqqumU-m.js";import"./Curve-Dgv1bkmk.js";import"./types-C8YB3Rw_.js";import"./step-CYRWapox.js";import"./path-BBMZd4YL.js";import"./useAnimationId-RRJHIbsh.js";import"./ActivePoints-DJU1iW-Z.js";import"./Dot-LPo-KV_X.js";import"./Symbols-Bvj98sZn.js";import"./symbol-BBpHRDU9.js";import"./activeStyles-BiUWHHiL.js";import"./ErrorBarContext-aVJ3-1Fv.js";import"./SetGraphicalItem-DDLdYaEN.js";import"./ActiveShapeUtils-BSswNh50.js";import"./useEffectiveDataKey-DFq44zXE.js";import"./CartesianAxis-h6iFNRUb.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CBGAyLwt.js";import"./Rectangle-DLgOogOC.js";import"./util-Dxo8gN5i.js";import"./Sector-DBSGorip.js";const Se={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},we=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,we as __namedExportsOrder,Se as default};
