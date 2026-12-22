import{R as t}from"./iframe-D5Xr33AB.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CeeKodZS.js";import{R as l}from"./zIndexSlice-C23qqkJF.js";import{C as x}from"./ComposedChart-BxvT4WTx.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CpjEiSiJ.js";import{L as a}from"./Line-Blgi41KN.js";import{X as c}from"./XAxis-w9jTGMzC.js";import{T as g}from"./Tooltip-CxBQ6feh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qgS4s7qC.js";import"./get-DkFe6FfX.js";import"./Label-B9ejAx1F.js";import"./Text-BU7fSMOR.js";import"./ZIndexLayer-DOb4iFUm.js";import"./index-51tLNLJi.js";import"./index-Dv5-urMY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BoLn90oE.js";import"./redux-toolkit.esm-aMuwYEcr.js";import"./axisSelectors-DI1Vmp99.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DEr48Rrt.js";import"./tags-1ets24TJ.js";import"./Layer-BINpexgP.js";import"./types-Bd3x6ln9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbpONdo6.js";import"./index-DbIyYOR2.js";import"./index-DvxtR3sU.js";import"./RechartsWrapper-CG5Gdu3N.js";import"./index-rpcnA_GR.js";import"./fillDefinitions-hFWucCTx.js";import"./CartesianChart-CS8HNAqv.js";import"./chartDataContext-BI-Kfxc3.js";import"./CategoricalChart-kmiFSmQm.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CPE4VmFD.js";import"./Rectangle-CGyS2ZyV.js";import"./useAnimationId-DhontOU2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCzRx26c.js";import"./tooltipContext-CbO0x_rC.js";import"./ErrorBarContext-m5WHk6BI.js";import"./activeStyles-DOg70f_t.js";import"./SetGraphicalItem-DFifARCd.js";import"./getZIndexFromUnknown-DajIyKOQ.js";import"./useEffectiveDataKey-1rXZhOZX.js";import"./useIsDotOffScreen-pi7LAg0H.js";import"./Curve-B_EfMbKb.js";import"./step-CU9IFdxy.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DwkR3V_8.js";import"./Dot--jXTetW_.js";import"./Symbols-BsHLwXqO.js";import"./symbol-Br5CinO9.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B123Eo4t.js";import"./Sector-Bx42O6wC.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
