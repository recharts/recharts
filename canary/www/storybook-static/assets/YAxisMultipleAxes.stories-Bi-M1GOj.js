import{R as t}from"./iframe-BTWM0r_p.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CwPevhjH.js";import{R as l}from"./zIndexSlice-FSdM67Ux.js";import{C as x}from"./ComposedChart-mcYjLOXN.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BPR8pOaQ.js";import{L as a}from"./Line-Dpzgw_-9.js";import{X as c}from"./XAxis-Bf4ynbJR.js";import{T as g}from"./Tooltip-DeYQwcvX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DJ4tBTvo.js";import"./get-DkFe6FfX.js";import"./Label-hpJXxN3O.js";import"./Text-BGRKIhZS.js";import"./ZIndexLayer-B0NLziHC.js";import"./index-C2S4w8Fo.js";import"./index-DUGvZHlg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-wgyznfuR.js";import"./redux-toolkit.esm-x2YliAKT.js";import"./axisSelectors-CFNlounj.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-rfD6HB5a.js";import"./tags-1ets24TJ.js";import"./Layer-BiarzgQN.js";import"./types-DgKGlQQU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-sDHLpR70.js";import"./index-uPU_PezM.js";import"./index-TGLGKr_s.js";import"./RechartsWrapper-CeZjsZoE.js";import"./index-CN9S2EXu.js";import"./fillDefinitions-D0F6uwJH.js";import"./CartesianChart-B2arQoUs.js";import"./chartDataContext-QCP4ZWYq.js";import"./CategoricalChart-DPszxidx.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-VIjggxo6.js";import"./Rectangle-DtOUvYLw.js";import"./useAnimationId-DZ5LZHI_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CF3mgZmu.js";import"./tooltipContext-Cvu2H7ho.js";import"./ErrorBarContext-xtoUtmal.js";import"./activeStyles-D4GeFPsi.js";import"./SetGraphicalItem-YpwPTPQ8.js";import"./getZIndexFromUnknown-cAt2dyPm.js";import"./useEffectiveDataKey-BZSZ9s_y.js";import"./getRadiusAndStrokeWidthFromDot-BIDZJId0.js";import"./Curve-7mh0UNhW.js";import"./step-DsWExjLx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C8o-0mZT.js";import"./Dot-DvV3tDpn.js";import"./Symbols-5C7_4E5H.js";import"./symbol-C9BRjl__.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CLtMRNrG.js";import"./Sector-CmSmDuyY.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
