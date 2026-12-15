import{R as t}from"./iframe-BWxgDquU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Dm3JKWpr.js";import{R as l}from"./zIndexSlice-D65TrB-z.js";import{C as x}from"./ComposedChart-BMHb3ok6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DiV6GnVr.js";import{L as a}from"./Line-DY_xuGbb.js";import{X as c}from"./XAxis-CkOPUB0r.js";import{T as g}from"./Tooltip-DNh-sKdx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1yE002U.js";import"./get-DkFe6FfX.js";import"./Label-DTaBbQws.js";import"./Text-D-gBizvA.js";import"./ZIndexLayer-CclaEQAp.js";import"./index-DSv_Hznu.js";import"./index-CygqkNHA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CLqmoOE_.js";import"./redux-toolkit.esm-DVYwXG4g.js";import"./axisSelectors-C2zUtcIw.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DdU_C8_e.js";import"./tags-1ets24TJ.js";import"./Layer-DRCBnH0c.js";import"./types-Brg_LDb3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BNw9uIed.js";import"./index-nQLRJi3q.js";import"./index-CTMPsocT.js";import"./RechartsWrapper-CZe1xViF.js";import"./index-BJ9LTEem.js";import"./fillDefinitions-CydY9E-J.js";import"./CartesianChart-CnynPRWJ.js";import"./chartDataContext-r2uX4kMT.js";import"./CategoricalChart-fz0JSKQc.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Co_VzMGe.js";import"./Rectangle-DRRqgAHY.js";import"./useAnimationId-CVFmVX72.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DHV33kPA.js";import"./tooltipContext-By1MCXHB.js";import"./ErrorBarContext-8m__dB4S.js";import"./activeStyles-H1-HBSo5.js";import"./SetGraphicalItem-tE-reWPp.js";import"./getZIndexFromUnknown-BhDiBEW5.js";import"./useEffectiveDataKey-CeBJcU-3.js";import"./getRadiusAndStrokeWidthFromDot-DSAA0-cq.js";import"./Curve-BT-RfFuG.js";import"./step-Da3mqgJZ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CIIeZAq8.js";import"./Dot-CkE2V3NK.js";import"./Symbols-j1Wh1IE9.js";import"./symbol-BBvqZDkm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D0mgVB8L.js";import"./Sector-BTCxFo7W.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
