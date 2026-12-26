import{R as t}from"./iframe-C_J7XnBE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B6NwUvD5.js";import{R as l}from"./zIndexSlice-ByreKK3A.js";import{C as x}from"./ComposedChart-DnPoxDS0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-gEDGer0x.js";import{L as a}from"./Line-CgeC6B8C.js";import{X as c}from"./XAxis-Dgr-lQ8A.js";import{T as g}from"./Tooltip-DM4smdD8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxXNlIcp.js";import"./get-DkFe6FfX.js";import"./Label-CPvD7v5o.js";import"./Text-CGwrZlci.js";import"./ZIndexLayer-D8aSAKS1.js";import"./index-BCcP4THf.js";import"./index-Y3cvZYhP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CnmbRbS2.js";import"./redux-toolkit.esm-BVLz91Mr.js";import"./axisSelectors-BWuQbjYG.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-gb3Q86Pn.js";import"./tags-1ets24TJ.js";import"./Layer-DRo_QJJQ.js";import"./types-ps1qSV4B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-K-1X2j0f.js";import"./index-BGBcoE8z.js";import"./index-CYeH3who.js";import"./RechartsWrapper-CqYxhCwe.js";import"./index-Z0q_YEAG.js";import"./fillDefinitions-dx86vhil.js";import"./CartesianChart-DbzXeVnr.js";import"./chartDataContext-BXAdyThn.js";import"./CategoricalChart-DaOZywDA.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-n-D8Cf0Q.js";import"./Rectangle-D2xL0Rtc.js";import"./useAnimationId-B4bjjAC2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TYirxnrJ.js";import"./tooltipContext-BImSoRW5.js";import"./ErrorBarContext-bb6aMmGO.js";import"./activeStyles-C3mgvGmO.js";import"./SetGraphicalItem-BXCAmgTJ.js";import"./getZIndexFromUnknown-BO8IcXR4.js";import"./useEffectiveDataKey-Bsd4PnGp.js";import"./Curve-Bap_O9YQ.js";import"./step-XkKktcZr.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DvQLEGVl.js";import"./Dot-Cug0bPny.js";import"./Symbols-DCD_lvgF.js";import"./symbol-C-wFPFxj.js";import"./useIsDotOffScreen-BTKNJPX8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BZ3JdhuV.js";import"./Sector-y-6Ny_76.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
