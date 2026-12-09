import{R as t}from"./iframe-CZ5xiJ6q.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BVhHZ0ij.js";import{R as l}from"./zIndexSlice-C3eGtfxx.js";import{C as x}from"./ComposedChart-AsuZJk-f.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CO1CD_wN.js";import{L as a}from"./Line-LAuNajJZ.js";import{X as c}from"./XAxis-CSOyFWhw.js";import{T as g}from"./Tooltip-lpoKgEHa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BLnI4okZ.js";import"./get-DleaNqK5.js";import"./Label-CPys_uBI.js";import"./Text-Dj56mS2F.js";import"./ZIndexLayer-BDETzVAN.js";import"./index-DIFZssaW.js";import"./index-DU5DqQLf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BpGi8N47.js";import"./redux-toolkit.esm-BHFXMNUl.js";import"./axisSelectors-j_EVqmfd.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Coqd12AB.js";import"./Layer-BxU8y9n8.js";import"./types-RlU8NY48.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dqv5FLuD.js";import"./index-DPNDjl_2.js";import"./index-CDdbeiXF.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-CKtuQdxz.js";import"./index-BUAGe03l.js";import"./fillDefinitions-DZsTLDIW.js";import"./CartesianChart-D2s_iE6p.js";import"./chartDataContext-o41BzgSr.js";import"./CategoricalChart--0jE4Mck.js";import"./dataEntryStyles-BOmhksy-.js";import"./Rectangle-CL4ofZH0.js";import"./useAnimationId-_8_cCcUM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CA9-QFn5.js";import"./tooltipContext-C6q6drr1.js";import"./ErrorBarContext-C4TJBWQ1.js";import"./activeStyles-DHSbA_rm.js";import"./SetGraphicalItem-CsraHITA.js";import"./getZIndexFromUnknown-BncPVzgh.js";import"./useEffectiveDataKey-DF3aCD_X.js";import"./omit-CqfrXqCu.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-CsELyo9y.js";import"./Curve-rJfCPYJO.js";import"./step-BCs0ZWKx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B9n8DwM-.js";import"./Dot-6N7PbPQ_.js";import"./Symbols--w_kSC-m.js";import"./symbol-DRvJpH-E.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3r6W00pE.js";import"./Sector-AxihIfba.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
