import{r as i,R as e}from"./iframe-Csh2hebI.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-C0asAhyn.js";import{R as C}from"./zIndexSlice-i3BjWj5T.js";import{L as s}from"./Line-Wb_3eHhx.js";import{X as p}from"./XAxis-Dc47MH4c.js";import{T as c}from"./Tooltip-DGhYp3ot.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BBKTThCI.js";import"./resolveDefaultProps-BYG2R4-X.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C39xnWX_.js";import"./redux-toolkit.esm-B4jwP1ga.js";import"./index-DBFhoFHU.js";import"./index-jtJa743l.js";import"./polarAxisSelectors-B40bPghv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D74CJEtD.js";import"./index-BY_L_qiX.js";import"./renderedTicksSlice-B87m21uZ.js";import"./index-CSqi8GqJ.js";import"./fillDefinitions-DfrF0cfB.js";import"./CartesianChart-BdoL9iSo.js";import"./chartDataContext-D1_wqnL2.js";import"./CategoricalChart-C4_Oi4s6.js";import"./getMaxDotSize-Bocp9-RT.js";import"./dataEntryStyles-5QZITI0V.js";import"./Label-BsRiHCho.js";import"./Text-CMl7MdJ2.js";import"./ZIndexLayer-Blp17-dS.js";import"./Layer-CXBW94ue.js";import"./Curve-AGEqhxKL.js";import"./types-DJ0JcTQ6.js";import"./step-DV-2mSQ4.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D8nxJkPr.js";import"./ActivePoints-9mibFM7-.js";import"./Dot-Cxc8Zo_S.js";import"./Symbols-C4E3cPOA.js";import"./symbol-BRyXCczP.js";import"./activeStyles-Bq4_vqIS.js";import"./ErrorBarContext-BQBIzBDM.js";import"./SetGraphicalItem-S7riCo3r.js";import"./ActiveShapeUtils-D9bzYGSg.js";import"./useEffectiveDataKey-veSpOnD7.js";import"./CartesianAxis-DoLb5vC5.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CbpZqZGb.js";import"./Rectangle-aTikb_XL.js";import"./util-Dxo8gN5i.js";import"./Sector-CYAXu-RV.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Se as __namedExportsOrder,Ie as default};
