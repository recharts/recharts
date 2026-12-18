import{r as i,R as e}from"./iframe-CxxKI_vE.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-i2BaR_3E.js";import{R as C}from"./zIndexSlice-B3x-GMNU.js";import{L as s}from"./Line-C2oXpneN.js";import{X as p}from"./XAxis-DPUFoVFM.js";import{T as c}from"./Tooltip-Bha5jseS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-53XTqX1c.js";import"./resolveDefaultProps-BdWfaGo8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-gFtuZuPz.js";import"./redux-toolkit.esm-D_6We1WT.js";import"./index-BFXyzy6E.js";import"./index-CBo0_-UO.js";import"./polarAxisSelectors-m7mGXrox.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CpBjuRnO.js";import"./index-BKp-g8Si.js";import"./renderedTicksSlice-j_BE-NCT.js";import"./index-wkQ9DorS.js";import"./fillDefinitions-B_m0v1by.js";import"./CartesianChart-Cf-B-t_J.js";import"./chartDataContext-CRRnZgkg.js";import"./CategoricalChart-BrT7p9EQ.js";import"./getMaxDotSize-DrOrdgef.js";import"./dataEntryStyles-BE8KM2Ts.js";import"./Label-BClXFDzS.js";import"./Text-jIvPJ9SX.js";import"./ZIndexLayer-Cw0ERWQc.js";import"./Layer-Biv6MuJD.js";import"./Curve-D-vNvA7M.js";import"./types-C5FEuamj.js";import"./step-DIS7I0qx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BME38BFz.js";import"./ActivePoints-CaMZO1Rc.js";import"./Dot-f8XvM9Mt.js";import"./Symbols-CJvyB_Ry.js";import"./symbol-B7GUMnLH.js";import"./activeStyles-DKaGy7q1.js";import"./ErrorBarContext-DnUxO9Pd.js";import"./SetGraphicalItem-DtaoZvoV.js";import"./ActiveShapeUtils-Lplzo8Hn.js";import"./useEffectiveDataKey-DlzBWNwf.js";import"./CartesianAxis-QuojV2CP.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B2c9-H2E.js";import"./Rectangle-CBa8RNN6.js";import"./util-Dxo8gN5i.js";import"./Sector-C_GL0YDe.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
