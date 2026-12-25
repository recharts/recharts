import{R as t}from"./iframe-CG42zXph.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BzGg-Aqd.js";import{R as l}from"./zIndexSlice-D3VpAw2w.js";import{C as x}from"./ComposedChart-DZz-AOGT.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DyvmZ83v.js";import{L as a}from"./Line-CVbaV2LQ.js";import{X as c}from"./XAxis-xsM7SUYv.js";import{T as g}from"./Tooltip-PbFBWwLE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDbxfic6.js";import"./get-DkFe6FfX.js";import"./Label-CUniXOO8.js";import"./Text-CVOFOoEG.js";import"./ZIndexLayer-D4qvyO_u.js";import"./index-TV_fQNAi.js";import"./index-DyFkLGmD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-wvOrxu0x.js";import"./redux-toolkit.esm-BA9KyYUv.js";import"./axisSelectors-sMGZ42iZ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CZ3J3hR9.js";import"./tags-1ets24TJ.js";import"./Layer-C8_o6RJq.js";import"./types-kJIvYfhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CBXinj1V.js";import"./index-Bx3974Ev.js";import"./index-PrtuQCyE.js";import"./RechartsWrapper-IKaMXkSF.js";import"./index-C7se6jAF.js";import"./fillDefinitions-BZtx9mgN.js";import"./CartesianChart-GXh26QHF.js";import"./chartDataContext-DhmJGhzo.js";import"./CategoricalChart-Cpf25_iU.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIwDXJ8V.js";import"./Rectangle-BPT7PFgp.js";import"./useAnimationId-DyR_GgL-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DujITbce.js";import"./tooltipContext-9pIIde5v.js";import"./ErrorBarContext-CEsKMwmw.js";import"./activeStyles-B52t0XVA.js";import"./SetGraphicalItem-BRGnYqqr.js";import"./getZIndexFromUnknown-B_NEfZum.js";import"./useEffectiveDataKey-PNWmVvgl.js";import"./useIsDotOffScreen-VA7vFFr1.js";import"./Curve-B_yZBZuh.js";import"./step-CKPRYUqd.js";import"./path-BBMZd4YL.js";import"./ActivePoints-69W1tW1o.js";import"./Dot-BlYY5sge.js";import"./Symbols-DGk4kua_.js";import"./symbol-u3As93ID.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B8pANlgi.js";import"./Sector-DvjDHti_.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
