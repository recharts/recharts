import{R as e}from"./iframe-B1GEy8LO.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Cr0NE0-I.js";import{R as h}from"./zIndexSlice-DMs_egzU.js";import{C as g}from"./ComposedChart-CdAHLb8-.js";import{L as x}from"./Line-DF2bo3yG.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-8pMhsHtB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHJYzkYC.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-BBZrv-MR.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-D5zmdqBX.js";import"./index-DG29mQpB.js";import"./index-C-wc5kZe.js";import"./Layer-B_6w2QdE.js";import"./Text-pZEe5Gvt.js";import"./ZIndexLayer-DDDX7Xyh.js";import"./Label-DDIn_x__.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BXobOe4k.js";import"./types-Bf7_w6vB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-pc9PGHSK.js";import"./index-BG9IN9RN.js";import"./index-C1XdGmB1.js";import"./axisSelectors-CwJ2V8Lg.js";import"./RechartsWrapper-GvrVyg8T.js";import"./index-DhPJic6S.js";import"./fillDefinitions-BS8yEFRs.js";import"./CartesianChart-lMt2xerB.js";import"./chartDataContext-B5cGRl9E.js";import"./CategoricalChart-CuB5bLZy.js";import"./once-Cymp7K-m.js";import"./Curve-BZQ11izg.js";import"./step-C21CcBBw.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CvSJ8A2c.js";import"./useAnimationId-BOz-ec0D.js";import"./dataEntryStyles-NX5WLjqA.js";import"./ActivePoints-D4ikAvxB.js";import"./Dot-ClaSiCL7.js";import"./Symbols-D0PCVm2V.js";import"./symbol-Bl5Pdrm_.js";import"./activeStyles-DiZ59SwP.js";import"./ErrorBarContext-B_Wy78u-.js";import"./SetGraphicalItem-DeB2VrGf.js";import"./useIsDotOffScreen-D1VO5dTs.js";import"./ActiveShapeUtils-B2qmIpii.js";import"./useEffectiveDataKey-BlgKINjO.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DBw5El0E.js";import"./Rectangle-BqfaFqCD.js";import"./util-Dxo8gN5i.js";import"./Sector-yVECaiXG.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
